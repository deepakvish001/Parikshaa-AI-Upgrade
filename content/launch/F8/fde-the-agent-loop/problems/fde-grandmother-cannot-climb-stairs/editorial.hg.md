## Samasya

**Lambi chat ko chhota karo, bina customer ki zarooratein, booking codes ya tool call ka aadha hissa khoye.**

```text
Input
1
{"chat": [{"from": "customer", "text": "My grandmother cannot climb stairs"}, {"from": "model", "text": "I look for hotels with a lift"}, {"from": "tool", "text": "ground floor room held as HT-4821"}, {"from": "model", "text": "The room is held"}, {"from": "customer", "text": "Good, now a taxi please"}], "limit": 20, "keep": 2, "words": 3}

Output
{"chat": [{"from": "customer", "text": "My grandmother cannot climb stairs"}, {"from": "summary", "text": "Earlier: I look for ground floor room Refs: HT-4821."}, {"from": "model", "text": "The room is held"}, {"from": "customer", "text": "Good, now a taxi please"}], "summaries": 1}
```

Seedhiyon wala sentence rehta hai. Do messages `Earlier: I look for ground floor room` ban jaate hain, aur `HT-4821` `Refs:` ke baad joda jaata hai.

## Samasya samjho

- Summary model likhta hai, isliye wo kuch bhi bhool sakta hai.
- Customer ki baat chhoti hoti hai aur aksar poori trip ka niyam hoti hai.
- Zyadatar model aisi chat nahi lete jisme tool ka answer apni call ke bina ho.

> **Note:** Poori chat kahin aur bhi save karo. Summary model ke liye hai; support ko aur baad mein replay ko original chahiye.

## Hal tak pahuncho

### Example 1: chat jiske ant mein do tool answers hain

Chat mein 6 messages hain aur `keep` 1 hai. Aakhri tool ka answer hai aur usse pehle wala bhi. Recent part un dono se pehle wale model message se shuru hota hai, yaani 3 messages rehte hain.

**Kyun ye example?** Ek kadam peeche jaana hamesha kaafi nahi, kyunki model ek saath kai tools call kar sakta hai.

### Brute force

Ant se chalo aur har message ko recent, said ya old mark karo, aur codes ek ek letter karke dhoondho. Kaam wahi hai, par lines bahut zyada.

### Optimal

Recent part ki shuruaat dhoondho aur use tool answers ke upar se peeche le jao. Usse pehle ka hissa customer ke messages aur baaki mein baanto. Baaki ki summary ek baar banao, dono texts mein ek hi pattern se codes dhoondho, aur jo gayab hain wo jodo.

## Code likho

Input padho, `shorten` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size of the chat) hai aur extra space O(size of the chat) hai.

Aam galti: Summary ke prompt mein "keep all codes" likhkar bharosa karna. Demo mein chalta hai aur sabse lambi chat mein fail hota hai, jabki zaroorat usi mein hai.

**Kahani model ko sunane do, aur facts apne code se sambhalo.**
