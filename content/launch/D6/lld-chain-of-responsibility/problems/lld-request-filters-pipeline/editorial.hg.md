## Samasya

**Request ko aise filters se guzaaro jo jawab de sakte hain, use badal sakte hain ya aage badha sakte hain.**

```text
Input                Output
11                   401
pipe app 0           200 asha fees-due 1
guard g fees         200 asha fees-due 1
memory m             fees-due
use app g
use app m
ask guest fees-due
send app
ask asha fees-due
send app
send app
path
```

Guest ke liye guard `401` deta hai, isliye uske peeche kuch nahi chalta. Asha aage jaati hai, desk apni call number 1 ke saath jawab deta hai, aur memory use rakh leti hai. Uski doosri request memory par hi khatam hoti hai.

## Samasya samjho

- Filter ko sirf request aur `next` dikhte hain, wo list kabhi nahi jisme wo khada hai.
- `next` se pehle ka kaam andar jaate waqt hota hai, aur uske baad ka kaam wapas aate waqt.
- Ek hi object kai pipelines mein kaam kar sakta hai, isliye wo yaad na rakhe ki uske baad kaun hai.

> **Note:** Web servers mein aise filters ko aksar middleware kehte hain.

## Hal tak pahuncho

### Example 1: library ka counter

Ek line mein teen kadam hain: retry, rename, counter. Counter apni doosri call par busy hai. Request rename se guzarti hai, `503` milta hai, aur retry apne `next` ko phir call karta hai. Nayi call ko rename se phir guzarna hai, tabhi counter ko naya path dikhta hai.

**Kyun ye example?** `next` ki doosri call se hi pata chalta hai ki jagah sahi jagah rakhi gayi thi ya nahi.

### Brute force

Pipeline mein ek number rakho aur `next` ki har call par badhao. Seedhe filters ke saath ek request theek chalti hai. Jab filter `next` ko do baar call karta hai, number pehle hi aakhir par hota hai, aur peeche ke filters chhoot jaate hain.

### Optimal

List ki har jagah ke liye ek chhota `Handler` banao. Wo apni jagah ka filter chalata hai aur use agli jagah ka handler deta hai, aur aakhri handler `end` hai. Aisa handler kabhi badalta nahi, isliye phir se call ho sakta hai. Filters bhi chhote rehte hain: `Guard` jawab deta hai, `Rename` nayi `Request` aage deta hai, aur `Memory` pehle dekhti hai aur baad mein rakhti hai.

```text
       «interface»                    «interface»
         Handler <------- next -------- Filter
      handle(request)            apply(request, next)
        ^    ^    ^                 ^   ^   ^   ^
        |    |    |                 |   |   |   |
     Desk  Step  Pipeline       Guard Rename Memory Retry
             ^    |  use, handle        ^
             |    |                     |
             +----+------ 0..* ---------+
        Desk and Retry are the program's
```

## Code likho

Ek `Pipeline, Guard, Rename, Memory` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for a request that passes f filters hai aur extra space O(f) hai.

Aam galti: Aayi hui request mein hi naya path likh dena. Jawab sahi aata hai, par wo object call karne wale ke paas ab bhi hai aur use badla hua milta hai.

**`next` ko apni jagah khud pata ho, aur jo objects tumhe mile unhe waise hi rehne do.**
