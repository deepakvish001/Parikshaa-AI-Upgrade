## Samasya

**Words ke do bags hain; pehle mein se kya bachta hai aur doosre ke liye kya kam padta hai?**

```text
Input                 Output
egg egg banana milk   left: banana=1 egg=1
egg milk milk         short: milk=1
                      pieces: 4 3
```

Store mein do egg, ek banana aur ek milk hai. Dinner ek egg aur ek milk le leta hai, aur doosra milk hai hi nahi.

## Samasya samjho

- Har word ek piece hai, isliye ek hi word kai baar aa sakta hai.
- Zero count wala item output mein nahi aana chahiye.
- Alphabetical printing diya hua program karta hai.

> **Note:** minus ki ek direction hoti hai, isliye dono results ke liye do alag subtraction chahiye.

## Hal tak pahuncho

### Example 1: chhota sa tiffin

Maano store `idli idli idli vada` hai aur maangi list `idli vada vada`. Ginti karne par store mein idli 3 aur vada 1, maange mein idli 1 aur vada 2. Store minus maanga se idli 2 bachti hai; vada -1 hota, to wo hat jaata hai. Maanga minus store se vada 1 milta hai; idli -2 hoti, to wo hat jaati hai.

**Kyun ye example?** ek hi item ek direction mein bacha hua aur doosri mein kam ho sakta hai, dono ek saath kabhi nahi.

### Brute force

Maangi list par chalo aur har baar store ki copy se ek matching word hata do. Dono taraf 20000 words hon to har search list par phir chalti hai, yaani lagbhag 4 * 10^8 steps.

### Optimal

`Counter` item se uske pieces ki ginti tak ki dictionary hai. Ek store ke liye aur ek maangi list ke liye banao, dono ek hi pass mein. Counters par `-` operator count se count ghatata hai aur sirf positive rakhta hai, isliye `have - want` bacha hua hai aur `want - have` kam pada hua. Lists sirf padhi jaati hain.

## Code likho

Input padho, `after_dinner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m + k log k) hai aur extra space O(k) hai.

Aam galti: `subtract()` use karna, jo counter ko wahin badal deta hai aur zero aur negative counts bhi rakhta hai.

**Counters asli stock jaise ghatte hain: kuch bhi zero se neeche nahi jaata.**
