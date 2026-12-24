## Samasya

**Sabse lamba pattern batao jo do baar hua, jahan doosri baar ka har step apne jodidaar se kam se kam g hafte baad ho.**

```text
Input   Output
ababa   3
2
```

Diary ababa hai aur g 2 hai. Hafte 1, 2, 3 me aba hai, aur hafte 3, 4, 5 me bhi aba. Har jodidaar theek 2 hafte baad hai, to jawab 3 hai.

## Samasya samjho

- Dono baar usi diary se badhte kram me chuni jaati hain.
- Niyam sirf jodidaaron ka hai: har baar ka t-wa hafta.
- Hafta 3 pehli baar ka aakhri step aur doosri baar ka pehla step ho sakta hai.

> **Note:** Dono baar ek doosre par aa sakti hain, isliye diary ko do hisson me kaatna galat hai.

## Hal tak pahuncho

### Example 1: gap jo match hata deta hai

`ffgfg` lo aur g = 3. Letter f hafte 1, 2 aur 4 par hai, aur g hafte 3 aur 5 par. Hafta 1, hafte 4 se jud sakta hai. Uske baad hafte 2 ke liye koi door wala f nahi. Hafte 3 aur 5 sirf 2 door hain. To jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki letters barabar hona kaafi nahi, unki doori bhi gini jaati hai.

### Brute force

Pehli baar ke hafton ka har set aazmao aur jodidaar greedy se rakho. Har hafte ke saath sets dugne ho jaate hain.

### Optimal

Diary ki do copies socho. Table ka cell pehli baar ke liye pehle `i` hafte aur doosri ke liye pehle `j` hafte lekar sabse lamba pattern rakhta hai. Agar hafte `i` aur `j` ka letter ek hai aur `j - i ≥ g`, to diagonal value plus 1 lo. Nahi to upar aur baayein me se behtar lo. Do rows kaafi hain.

## Code likho

Input padho, `longestRepeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sowing-pattern-repeated-after-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: sirf `i != j` check karna, jo bina gap wala niyam hai.

**String ko khud se milaate waqt tay karo ki kaunsi jagahen jud sakti hain.**
