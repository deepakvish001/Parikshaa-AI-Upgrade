## Samasya

**Turn ke reads turant chalao aur har write ko yes ka intezaar karne do.**

```text
Input
1
{"kinds": {"get_stock": "read", "place_order": "write", "pay_advance": "write"}, "calls": [{"id": "c1", "tool": "get_stock", "args": {"item": "sugar"}, "gives": "12 bags"}, {"id": "c2", "tool": "pay_advance", "args": {"mill": "Kisan Sugar", "rupees": 20000}, "gives": "paid"}, {"id": "c3", "tool": "place_order", "args": {"item": "sugar", "bags": 80}, "gives": "order 5512"}], "owner": {"c2": "no", "c3": "yes"}}

Output
{"answers": [{"result": "12 bags", "status": "done"}, {"status": "refused"}, {"result": "order 5512", "status": "done"}], "asked": ["c2", "c3"], "ran": ["c1", "c3"]}
```

Stock turant padha jaata hai. Advance ko no milta hai, aur isse baad ka order nahi rukta: use yes milta hai.

## Samasya samjho

- Faisla `kinds` karta hai, tool ka naam kabhi nahi.
- Jo tool `kinds` mein nahi hai wo write hai.
- `None` no nahi hai: wo call baad mein ho sakti hai.

> **Note:** Asli agent mein ruki hui calls save hoti hain, aur owner ke jawab ke baad turn aage badhta hai.

## Hal tak pahuncho

### Example 1: ek helper jo store mein dekh sakta hai par cash box mein nahi

Calls: read, anjaan tool, read, write. Owner ne kuch nahi kaha. Pehla read chalta hai. Anjaan tool use dikhaya jaata hai aur ruka rehta hai. Doosra read chalta hai. Write bina sawaal ke ruki rehti hai. Usse ek hi baar poochha gaya.

**Kyun ye example?** Chaar calls mein teeno rules dikh jaate hain, aur ye bhi ki ek khula sawaal kaafi hai.

### Brute force

Bina jawab wali pehli write dhoondho, phir har call ko uski jagah se status do. Iske liye saare jawab pehle se chahiye, jo asli desk ke paas nahi hote.

### Optimal

Calls par ek chakkar lagao. Kind `"read"` ho to chalao. Warna poochho, agar koi write pehle se khuli na ho. `None` flag laga deta hai, `"yes"` ke alawa sab refused hai, aur yes par call chalti hai.

## Code likho

Input padho, `run_turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: `!= "read"` ki jagah `== "write"` likhna. Dono ek jaise lagte hain, jab tak koi tool jodkar table bhool na jaaye.

**Jo free hai uska naam likho, aur baaki sab ko khatarnaak maano.**
