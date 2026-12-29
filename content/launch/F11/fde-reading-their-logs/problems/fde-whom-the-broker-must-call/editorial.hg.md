## Samasya

**Tries ki list se un logon ki list banao jinhe phone karna hai, un orders ke saath jo sach mein kho gaye.**

```text
Input
1
{"tries": [{"client": "BK-17", "order": 1, "result": "refused"}, {"client": "AM-204", "order": 2, "result": "timeout"}, {"client": null, "order": 1, "result": "refused"}, {"client": "BK-17", "order": 1, "result": "ok"}, {"client": "AM-204", "order": 2, "result": "refused"}, {"client": "CD-9", "order": 4, "result": "refused"}, {"client": "CD-9", "order": 3, "result": "timeout"}, {"client": "CD-9", "order": 4, "result": "refused"}]}

Output
[{"client": "CD-9", "orders": [3, 4]}, {"client": "AM-204", "orders": [2]}]
```

BK-17 bahar ho jaata hai kyunki baad ki ek try pahunch gayi. CD-9 do khoye orders ke saath pehle hai, phir AM-204 ek ke saath.

## Samasya samjho

- Ek record ek try hai, ek order nahi.
- Order ki key client aur number ki jodi hai.
- Bina client wala record khud ka test hai, kisi ka order nahi.

> **Note:** Asli case mein `timeout` par dhyaan do: ho sakta hai order exchange tak pahuncha ho, bas jawab wapas na aaya ho. Desk poochhti hai, order dobara nahi bhejti.

## Hal tak pahuncho

### Example 1: teen clients aur ek besabar app

X order 1 ko paanch baar try karta hai aur kabhi safal nahi hota. Y orders 1 aur 2 ko ek-ek baar try karta hai aur fail hota hai. X ki paanch fail tries hain, Y ki do, par Y ke do orders khoye aur X ka ek. Isliye Y ko pehle phone.

**Kyun ye example?** Ye dikhata hai ki error lines ki ginti nuksaan ka galat naap hai.

### Brute force

Har record ke liye poore log mein usi order ki safal try dhoondo. Sahi hai, par 3000 records mein nabbe lakh baar dekhna padta hai.

### Optimal

Ek baar chalo aur `ok` wali har jodi set mein daalo. Dobara chalo: khud ke tests aur set wali jodiyan chhodo, aur order number uske client ke set mein jodo. Ant mein har client ke numbers sort karo, phir clients ko khoye orders ki ginti aur code se.

## Code likho

Input padho, `whom_to_call` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Aakhri try se faisla karna. App aksar order dobara bhejta hai jabki pehli copy maan li gayi thi, aur wo doosri copy refuse hoti hai.

**Log aur orders gino, lines kabhi nahi.**
