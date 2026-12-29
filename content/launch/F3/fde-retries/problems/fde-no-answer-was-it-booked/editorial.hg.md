## Samasya

**Aisi API se theek ek pickup book karo jo jawab kho deti hai aur repeat ko pehchaanti nahi.**

```text
Input
2
{"ref": "TEA-7", "lag": 5, "tries": 3, "old": 0, "calls": [{"status": 0, "done": false, "shows": 0}, {"status": 201, "done": true, "shows": 1}], "finds": [0, 0]}
{"ref": "TEA-8", "lag": 5, "tries": 3, "old": 0, "calls": [{"status": 422, "done": false, "shows": 0}], "finds": [0]}

Output
{"books": 2, "open": ["B-1"], "returned": "B-1"}
{"books": 1, "open": [], "returned": null}
```

TEA-7 ke liye 5 second baad bhi list khaali hai, yaani kuch book nahi hua aur doosri try safe hai. TEA-8 mein aisi galti hai jo dohrane se theek nahi hoti.

## Samasya samjho

- Timeout ke peeche do kahaniyan ho sakti hain, aur sirf courier ki list unhe alag kar sakti hai.
- Khaali list `lag` second ke baad hi saboot hai.
- Tumhara apna `ref` hi dhoondhna mumkin banata hai: wo pehli call se pehle tay hona chahiye.

> **Note:** Courier kabhi idempotency keys de to unhe use karo. Tab repeat khud safe hota hai aur ye saara jhanjhat khatam.

## Hal tak pahuncho

### Example 1: aakhri try ka khoya hua jawab

`tries` 1, `lag` 6. Call 500 lautati hai. 6 second ruko, dekho: `B-1` open hai. Wahi return karo. Bina dekhe clerk phone se book kar deta, aur do rider aate.

**Kyun ye example?** Koi try nahi bachi, phir bhi ek kaam baaki hai: aakhri jawab bhi baaki jaisa hi anjaan hai.

### Brute force

Courier ke notes mein padho ki har call ne asal mein kya kiya. Tests aise hi jaanche jaate hain, par counter par ye notes kisi ke paas nahi, sirf jawab hain jo kho sakte hain.

### Optimal

`tries` baar tak dohrao: book karo, 201 par return, 429 ya 503 ke baad aage, aakhri status par ruko. Anjaan status ke baad `lag` sleep karo, `find` ko tab tak poocho jab tak wo 200 na de, aur open booking ho to return karo. Sirf jawab mila hua look, jisme open booking na ho, agli try tak le jaata hai.

## Code likho

Input padho, `book_once` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries) bookings and one look or more for each unknown one hai aur extra space O(1) hai.

Aam galti: Turant dekhna. List kuch second peeche hai, "kuch nahi" kehti hai, aur program us par bharosa karke doosra rider bhej deta hai.

**Anjaan bhi haan aur na ke saath ek teesra result hai, aur wo dekhne ko kehta hai.**
