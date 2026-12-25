## Samasya

**Oases ki wo jodiyan gino jinke beech odd aur even dono trips hain aur koi track do baar nahi chalta.**

```text
Input   Output
7 6     9
1 2
2 3
3 1
3 4
4 5
6 7
```

Oases 1 se 5 jude hain, 10 jodiyan, aur 6 aur 7 ki 1 jodi. Ring 1, 2, 3 odd hai. Uske bina 4 aur 5 saath rehte hain, aur 6 aur 7. To 11 − 1 − 1 = 9.

## Samasya samjho

- Tracks gayab hote hain, oases nahi.
- Double tracks do alag tracks hain.
- Jo jodi judi nahi hai wo kabhi nahi ginti.

> **Note:** Ring tak pahunchna aur nikalna bina kisi track ko do baar chale hona chahiye.

## Hal tak pahuncho

### Example 1: side gali me ek ring

Tracks 1-2, 2-3, 3-4, 4-5, 5-3. Ring 3, 4, 5 odd hai, aur 2-3 akela link hai. Jodi 1, 2 ring istemal nahi kar sakti. 10 me se baaki 9 jodiyon me 3, 4 ya 5 hai, aur wo sab flexible hain.

**Kyun ye example?** Ring 1 aur 2 ke paas hai, par usse wapas aane ka raasta nahi.

### Brute force

State jagah aur istemal hue tracks ka set hai, 2^70000 tak sets.

### Optimal

Jis track ke hatne se naksha toot jaata hai, yaani bridge, use zyada se zyada ek baar paar karte hain aur tabhi jab wo raaste par ho. Baaki tracks bina bridge wale hisse banate hain. Agar hisse me odd cycle nahi, to do jagahon ke beech uski trips ki ek hi parity hai. Agar hai, to uske har x se bina common track wale do raaste odd cycle tak jaate hain, to har do jagah x, y ki dono parity milti hain, x = y par bhi. To jodi theek tab flexible hai jab unke beech hisson ke path me ek odd hissa ho. Depth-first tree me even doori wale ancestor tak ka track apne hisse me odd cycle dikhata hai. Saari judi jodiyan gino, aur bridges se jude even hisson ke groups ke andar ki jodiyan ghatao.

## Code likho

Input padho, `flexiblePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tracks-gone-after-one-day-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent ko uske number se chhodna. Parent tak doosra track asli wapasi ka raasta hai.

**Jab edges ek hi baar chalein, to bridges par kaato aur dekho ki har hissa kya kar sakta hai.**
