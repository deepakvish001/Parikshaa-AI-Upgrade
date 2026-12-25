## Samasya

**Kam se kam kitne pins ulte karein ki circle par koi bhi k padosi pins barabar na hon.**

```text
Input       Output
9 3         2
UUDDDUDUU
```

Circle me 4 U pins ka ek block hai, jo string ke end ke paar jaata hai, aur 3 D pins ka ek block. Baaki blocks me 1 pin hai. k = 3 par dono lambe blocks ko ek-ek tap chahiye.

## Samasya samjho

- Pins circle me hain, isliye aakhri aur pehla pin padosi hain.
- Ek tap ek pin ko U se D ya wapas karta hai.
- Jawab -1 tabhi hai jab circle ko kisi tarah safe na banaya ja sake.

> **Note:** k = 2 par poore circle me pins alternate hone chahiye, isliye odd circle ka koi jawab nahi.

## Hal tak pahuncho

### Example 1: ek block jo dono siron par chhupa hai

k = 3 aur pins UUDDUU lo. Seedhi row ki tarah padho to 2-2 ke teen blocks hain, sab theek lagta hai. Circle me aakhri do U pehle do se jud kar 4 ka block banate hain, aur ek tap chahiye.

**Kyun ye example?** Row padhne ki galti string ke andar nahi dikhti, sirf uske do siron ke paar dikhti hai.

### Brute force

Har pin set try karo, chhote sets pehle, aur circle check karo. n = 200000 par sets ki ginti bahut hi badi hai.

### Optimal

Length L ke barabar pins ke block me L // k aise groups hain jo overlap nahi karte, to utne taps chahiye hi. k kam se kam 3 ho to utne kaafi hain: block ke andar tap karo, end aaye to usse ek pehle, aur k ka naya block nahi banta. Sab barabar pins wale circle ke sire nahi hote, wahan ek tap n me se zyada se zyada k windows theek karta hai, to n / k upar round karke chahiye. k = 2 par dono alternating circles se milao.

## Code likho

Input padho, `fewestTaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pins-on-a-round-lock-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: k = 2 par bhi L // k lagana, jahan ek tap aksar nayi barabar jodi bana deta hai.

**Pehle non-overlapping groups se lower bound nikaalo, phir har case me dekho ki wo milta hai ya nahi.**
