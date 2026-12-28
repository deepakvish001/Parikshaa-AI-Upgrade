## Samasya

**Mele ke teen hisaab nikalo: ek number, ek table, aur har stall ka ek number.**

```text
Input      Output
1          70.0
3 2 2 3    10.0 60.0
10 20 5    20.0 120.0
3 1 4      5.0 30.0
1 6        50.0 65.0
10 20 5
8 0 12.5
1 2 0
5 3 2
```

Item by item 30 + 20 + 20 se 70 banta hai. Pack table har pair ko rakhti hai, aur har stall sirf apni row jodta hai: 50 aur 65.

## Samasya samjho

- Pehla hisaab **dot product** kehlata hai: partners ko multiply karo, sab jod do.
- Doosra **outer product** hai: har koi har kisi se milta hai, kuch nahi judta.
- Teesra har row ka apna dot product hai.

> **Note:** Letters sirf naam hain. `"a,a->"` ka matlab wahi hai jo `"i,i->"` ka.

## Hal tak pahuncho

### Example 1: wahi do lists, do rules

[1, 2] aur [3, 4] lo. Ek shared letter aur kuch na rakho: 1·3 + 2·4 = 11. Do letters, dono rakho: table 3, 4 aur 6, 8. Do letters aur kuch na rakho to poori table jud jaati hai: 21, jo yahan kisi kaam ka hisaab nahi.

**Kyun ye example?** Isse dikhta hai ki sirf letters se jawab badal jaata hai; numbers wahi rehte hain.

### Brute force

Har letter ka ek loop, andar ek multiplication. Ye sahi hai aur letters yahi batate hain, bas Python mein dheema hai.

### Optimal

Axes ko naam do. Same jagah, same letter: `"i,i->"`. Do alag axes, do letters, dono rakho: `"i,j->ij"`. Do tables box by box, rows rakho: `"ij,ij->i"`.

## Code likho

Input padho, `fair_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k + r * c) hai aur extra space O(n * k) hai.

Aam galti: Teesre hisaab mein galat letter rakhna. Tab stalls par sum hota hai aur har item ka paisa milta hai, aur square table mein koi error bhi nahi aata.

**Arrow ko bol kar padho: jo rakha wo rahega, jo chhoda wo jud jaayega.**
