## Samasya

**Mark se pehle ki ek window dobara padho aur har lot ki sirf wo sabse nayi entry bhejo jo portal ke paas nahi hai.**

```text
Input
1
{"overlap": 30, "mark": 0, "portal": {}, "entries": [{"lot": "P1", "rev": 1, "opened_at": 5, "bags": 80, "saved_at": 9}, {"lot": "P3", "rev": 1, "opened_at": 18, "bags": 40, "saved_at": 19}, {"lot": "P2", "rev": 1, "opened_at": 8, "bags": 30, "saved_at": 36}], "runs": [20, 40]}

Output
[{"mark": 18, "put": [["P1", 1, 80], ["P3", 1, 40]]}, {"mark": 18, "put": [["P2", 1, 30]]}]
```

Pehli run mark 18 par khatam hoti hai. P2 ka form 8 par khula aur 36 par save hua. Doosri run -12 se padhti hai, portal se P1, P2 aur P3 ke baare mein poochti hai, aur sirf P2 put karti hai.

## Samasya samjho

- `opened_at` tay karta hai ki window mein kya hai. `rev` tay karta hai ki sach kya hai.
- Yahan do baar padhne se nuksaan nahi, kyunki portal ke apne revisions bata dete hain ki kya pahunch chuka hai.

> **Note:** Overlap ek vaade par tika hai. Lunch bhar khula chhoda form phir bhi nikal jaata hai, isliye kai teams hafte mein ek baar sab kuch milati bhi hain.

## Hal tak pahuncho

### Example 1: overlap 10 aur mark 50

Window 40 se shuru hoti hai. Usme lot P6 ke rev 4 (47 par khula) aur rev 5 (42 par khula) hain. Portal ke paas rev 4 hai. Rev 5 put hota hai, aur mark 50 hi rehta hai.

**Kyun ye example?** Yahan bade revision ka time pehle ka hai.

### Brute force

Window ki har entry ko baaki sab se milao. Ye sahi hai, par lambi window mein slow hai.

### Optimal

Window par ek baar chalo. Dict mein har lot ki sabse bade `rev` wali entry rakho, aur baad ka `opened_at` aaye to mark badhao. Phir in saare lots ke liye `portal.revs` ek baar poocho, aur entry tabhi put karo jab uska `rev` portal wale se bada ho; anjaan lot 0 gina jaata hai.

## Code likho

Input padho, `send_with_overlap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per run for m entries in the window hai aur extra space O(m) hai.

Aam galti: Sabse baad ke `opened_at` wali entry chunna. Zyadatar din ye sahi hai, jab tak do clerks ek hi lot par kaam na karein.

**Overlap rakho taaki kuch khoye nahi, revisions milao taaki kuch dohraye nahi.**
