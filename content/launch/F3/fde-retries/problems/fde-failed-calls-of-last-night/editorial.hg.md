## Samasya

**Fail hui calls ko teen hisson mein baanto: jo program dohra sakta hai, jo insaan ko check karni hain, aur jo kisi ko theek karni hain.**

```text
Input
1
[{"id": "c1", "method": "GET", "error": "timeout"}, {"id": "c2", "method": "POST", "status": 422}, {"id": "c3", "method": "POST", "status": 503}, {"id": "c4", "method": "POST", "status": 500, "idem_key": "k-812"}]

Output
{"again": ["c1", "c3", "c4"], "check": [], "fix": ["c2"]}
```

`c1`, `c3` aur `c4` teen alag wajah se dohrayi ja sakti hain: ek read, ek call jo hui hi nahi, aur ek key. `c2` ke andar galti hai.

## Samasya samjho

- Status do baatein batata hai: doosri koshish chal sakti hai ya nahi, aur pehli shayad chal gayi thi ya nahi.
- `429` aur `503` kaam shuru hone se pehle aate hain, isliye booking bhi dobara bheji ja sakti hai.
- Timeout kaam ke baare mein kuch nahi kehta. Wo bas itna kehta hai ki tumne jawab nahi suna.

> **Note:** Doosra courier `503` ko alag tarah se use kar sakta hai. Unka errors wala page padho aur apni table usse banao, tab bharosa karo.

## Hal tak pahuncho

### Example 1: kitaab ki dukaan ki teen calls

502 wala `POST` bina key ke `check` mein jaata hai. 502 wala `DELETE` `again` mein, kyunki do baar cancel hua pickup bhi cancel hi hai. 404 wala `POST` `fix` mein jaata hai.

**Kyun ye example?** Ek hi status 502 do lists mein jaata hai, yaani sirf status se faisla nahi ho sakta.

### Brute force

Ek table likho jisme har failure do baar ho, ek baar bina nuksaan wali calls ke liye aur ek baar baaki ke liye, aur har call usme dekho. Ye utna hi tez hai. Table lambi hai, par customer use padh kar theek kar sakta hai.

### Optimal

Log par ek chakkar lagao. `error` lo, aur wo na ho to `status`. "Nahi hua" wale set mein ho to dohrao. "Pata nahi" wale set mein ho to method aur key dekho. Baaki sab ko theek karna padega. Har id turant jodne se log ka kram bana rehta hai.

## Code likho

Input padho, `sort_failures` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per night hai aur extra space O(n) hai.

Aam galti: Sirf pehle digit se baantna: 4 matlab hamari galti, 5 matlab unki. Tab 429 kabhi nahi dohraya jaata, 501 hamesha dohraya jaata hai, aur timeout wali booking do baar ho jaati hai.

**Jo pakka nahi hua ya jo do baar ho sakta hai use dohrao; baaki ke baare mein poocho.**
