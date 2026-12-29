## Samasya

**Wahi rows lautao, par customer desk ko utni kam calls karke jitni uske niyam allow karte hain.**

```text
Input
2
{"most": 50, "orders": [{"no": 5001, "customer": 310}], "customers": [[310, "Asha Rao", "9810012345"]]}
{"most": 50, "orders": [{"no": 5002, "customer": null}], "customers": []}

Output
{"rows": [{"name": "Asha Rao", "no": 5001, "phone": "9810012345"}]}
{"rows": [{"name": "counter sale", "no": 5002, "phone": null}]}
```

Case 1 mein ek order mein ek customer hai, isliye ek call naam de deti hai. Case 2 mein poochhne ke liye koi nahi, aur row bina call ke banti hai.

## Samasya samjho

- Limit alag customers ginti hai, orders nahi: ek parivaar ke do orders ke liye parivaar ek hi baar chahiye.
- Jawab `id` ke kram mein hai aur sawaal se chhota ho sakta hai. Sirf usme likha `id` batata hai ki data kiska hai.
- "not found" aur "counter sale" Irfan ke liye do alag baatein hain. Pehli ko dekhna padta hai.

> **Note:** Program kabhi galat nahi tha, isliye koi test fail nahi hua. Aisi galti tabhi dikhti hai jab list badhti hai.

## Hal tak pahuncho

### Example 1: ek badi saree dukaan ki subah

Paanch orders mein customers 7, 7, 9, 12 aur 7 hain, aur `most` 2 hai. Alag ids 7, 9 aur 12 hain. Pehli call 7 aur 9 poochhti hai, doosri 12. Phir teen jaane hue customers se paanch rows banti hain.

**Kyun ye example?** Program jaisa mila tha waisa in rows ke liye paanch calls karta, jinme se teen ek hi customer ke liye.

### Brute force

Har order ke liye ek call. 400 orders aur ek call ka ek third second, yaani do minute se zyada ka intezaar, aur agle mahine aur bhi zyada.

### Optimal

Orders par ek baar chalo aur ids ek set mein jama karo. Unhe `most` ke tukdon mein kaato, har tukde ke liye ek call karo, aur har customer ko uske `id` ke neeche dict mein rakho. Doosra chakkar rows banata hai. 400 customers aur ek call mein 50, to 8 calls, teen second se kam.

## Code likho

Input padho, `morning_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case, with d / most calls hai aur extra space O(d) hai.

Aam galti: Alag ids ki jagah orders ko tukdon mein kaatna. Ye batch jaisa dikhta hai, par unhi parivaaron ko baar baar poochhta hai.

**Jo chahiye wo sab ek baar mein poochho, phir haath mein aaye jawab se kaam karo.**
