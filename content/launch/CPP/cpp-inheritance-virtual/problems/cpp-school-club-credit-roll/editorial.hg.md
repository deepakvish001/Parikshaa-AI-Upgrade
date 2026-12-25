## Samasya

**Ek hi loop har kind ke member se alag rule kaise chalwaye?**

```text
Input   Output
3 4     sports 15
1 2 3   music 15
1 5     monitor 10
2 5     music 6
3 5     46
2 3
```

Pehle teen sawaalon mein wahi paanch ghante hain, phir bhi 15, 15 aur 10 aate hain kyunki objects alag hain. Aakhri music ke 3 ghante hain, to 6 aur koi bonus nahi. Sum 46 hai.

## Samasya samjho

- `all` mein `Member*` hain, par har pointer ek child object ko dikhata hai.
- Kind sirf ek baar, object banate waqt padha jaata hai; baad mein koi nahi poochta.

> **Note:** override ka signature parent se bilkul milna chahiye.

## Hal tak pahuncho

### Example 1: ek music member

Ek music member aur 4 ghante lo. Pointer ka type `Member*` hai, par object `Music` hai. `m->credits(4)` `Music::credits` chalata hai aur 8 + 5 = 13 deta hai. `m->club()` `music` deta hai. 2 ghante par wahi call 4 deti hai.

**Kyun ye example?** function ka chunav program chalte waqt object dekh kar hota hai.

### Brute force

Kind save karo aur har sawaal par `if` chain likho. Ye chalta hai, par jahan bhi credits chahiye wahan chain dobara aati hai, aur naya club aane par sab jagah dhoondhni padti hai.

### Optimal

Base dono functions ko `virtual` banata hai. Har child unhe override karta hai, aur `const` ke baad `override` likhne se compiler signature check karta hai. Phir `main` ko kinds ka kuch pata nahi chahiye: `m->credits(hours)` khud sahi code chunta hai. Base ka destructor bhi virtual hai, isliye `Member*` se delete karna safe hai.

## Code likho

Ek `Member` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: child mein `const` bhool jaana, jisse naya function ban jaata hai; pointer tab base wala version chalata hai aur 0 milta hai.

**Har baar `override` likho, to galat signature compiler pakad lega.**
