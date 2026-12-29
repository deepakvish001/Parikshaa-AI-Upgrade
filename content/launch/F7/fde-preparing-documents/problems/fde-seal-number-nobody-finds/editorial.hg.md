## Samasya

**Scan kiye hue part codes ko un codes ki list ki madad se theek karo jo sach mein hain.**

```text
Input
1
{"text": "Fit the ring TR-2O51 for the pump and keep one TR-Z077 as a spare", "codes": ["TR-2051", "TR-2077", "TR-3051"]}

Output
{"ask": [], "text": "Fit the ring TR-2051 for the pump and keep one TR-2077 as a spare"}
```

`TR-2O51` aur `TR-2051` ka roop ek hai, aur kisi aur code ka nahi. Isliye badalna surakshit hai.

## Samasya samjho

- Saajha roop sirf milane ke liye hai. Use text mein kabhi nahi likhte.
- Jo word pehle se code hai use madad nahi chahiye, chahe uska judwa ho.
- `ask` jawab ka hissa hai: yahi un kaagazon ki list hai jinhe dekhna hai.

> **Note:** Scan ka text theek kiye hue text ke saath rakho. Koi niyam galat nikle to phir se shuru kar sakte ho.

## Hal tak pahuncho

### Example 1: codes SL-20B, SL-208 aur TR-15

`TR-lS` ka roop TR-15 hai, jo ek code ka hai, isliye wo `TR-15` ban jaata hai. `SL-2OB` ka roop SL-208 hai. Do codes ka yahi roop hai, isliye wo `ask` mein jaata hai. `SL-20B` code hai aur waisa hi rehta hai.

**Kyun ye example?** Teen words niyam ke teeno case dikhate hain.

### Brute force

Har word ko har code se ek ek nishaan karke milao. 60 words aur 200 codes ke liye theek hai. Das lakh words aur 40000 codes ke liye nahi.

### Optimal

Har nishaan ko uske group ke pehle nishaan par le jao. Codes ko unke roop ke neeche dict mein rakho. Word ke siron ke nishaan kaato, poocho ki wo code hai ya nahi, aur uska roop dhoondho. Ek code: badlo. Do ya zyada: poocho. Dict se har word ek hi lookup hai.

## Code likho

Input padho, `read_codes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n signs in the line and the list hai aur extra space O(c) for c codes hai.

Aam galti: Poore text mein O ki jagah 0 likhna. Code theek ho jaata hai, aur "Oil" ban jaata hai "0il", jise koi search nahi kar sakta.

**Faisla asli codes ki list ko karne do, aur jab wo na kar sake to bata do.**
