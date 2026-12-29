## Samasya

**Jo chhap sakta hai wo sab kram se chhaapo, aur queue ko rokne wale records kam calls mein dhoondo.**

```text
Input
1
{"size": 4, "queue": [[1000, "W-1"], [1001, "W-2"], [1002, "W-3"], [1003, "W-4"]], "bad": [1002], "busy": []}

Output
{"aside": [1002], "held": [], "printed": [1000, 1001, 1003]}
```

Mana hua batch aadha hota hai. Baaya aadha theek hai. Daaya mana hota hai aur phir aadha hota hai, aur 1002 mil jaata hai. Ye 5 calls hain.

## Samasya samjho

- "bad" group ke baare mein hai, record ke baare mein nahi. Sirf ek ka group batata hai ki kaun hai.
- "busy" press ke baare mein hai. Call dohrao aur kuch nateeja mat nikaalo.
- Alag rakhna record ka ant nahi hai. Kisi ko `aside` dekh kar use theek karna hai, aur `held` batata hai ki uske liye kitna ruka hai.

> **Note:** Batti "sending" keh rahi thi, aur wo sach tha. Queue ke sabse purane record ki umar dekho, sirf ye nahi ki program chal raha hai.

## Hal tak pahuncho

### Example 1: 8 ka batch jisme jagah 6 par ek kharaab record hai

1 se 8 mana, 1 se 4 chhape, 5 se 8 mana, 5 aur 6 mana, 5 chhapa, 6 mana aur alag rakha, 7 aur 8 chhape. Saat calls, aur 1 + 2 * 3 = 7 allowed hain. Agar 8 usi order ka hota jiska 6 hai, to ant mein sirf 7 jaata.

**Kyun ye example?** Ye dikhata hai ki daaye hisse ko tab poochhte hain jab baaya tay ho jaaye, aur tab kaun jaa sakta hai.

### Brute force

Mana hue batch ko ek ek record karke bhejo. Kaam karta hai, par 64 records aur har call ka ek second, to ek kharaab record ek minute leta hai, aur parivaar ki paste wali galti aksar das das mein aati hai.

### Optimal

Ek function ek group bhejta hai. Pehle wo ruke orders ke records nikaalta hai aur koi na bache to khatam. Press busy ho to call dohraata hai. Ek ka mana hua group alag rakha jaata hai aur apna order rokta hai. Bada group bant-ta hai, aur function khud ko pehle baaye aur phir daaye aadhe ke liye bulata hai. Pehle baaya lene se queue ka kram bana rehta hai.

## Code likho

Input padho, `empty_queue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + b log size) per case, for b records set aside; as many calls as the limit allows, or fewer hai aur extra space O(n) hai.

Aam galti: Ruke orders ko sirf naya batch kaatte waqt nikaalna. Usi parivaar ka agla record aksar kharaab wale ke theek peeche, usi batch mein hota hai.

**Ek kharaab record kuch calls le sakta hai, poori queue kabhi nahi.**
