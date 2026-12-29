## Samasya

**Payroll ko sirf wo fields bhejna jinki value aaj raat alag hai.**

```text
Input
1
{"saved": {"W1": {"name": "Asha Kale", "phone": "7000010001", "rate": 6500}, "W2": {"name": "Ravi More", "phone": "7000010002", "rate": 7000}}, "tonight": [{"code": "W1", "name": "Asha Kale", "phone": "7000019999", "rate": 6500}, {"code": "W2", "name": "Ravi More", "phone": "7000010002", "rate": 7000}, {"code": "W3", "name": "Jose Lobo", "rate": 7250}]}

Output
[{"code": "W1", "set": {"phone": "7000019999"}}, {"code": "W3", "set": {"name": "Jose Lobo", "rate": 7250}}]
```

`W1` ke liye ek phone jaata hai, `W2` ke liye kuch nahi, aur naye `W3` ke saare fields.

## Samasya samjho

- Na bheja gaya, `null` aur `0` teen alag baatein hain.
- `skills` ke kram ka koi matlab nahi, isliye wo badlav nahi hai.
- Khaali `set` bheja hi nahi jaata.

> **Note:** Chhote patch ka ek aur fayda hai: agar payroll mein koi usi minute bank account theek kar raha ho, to sirf phone wala patch uske upar nahi likhta.

## Hal tak pahuncho

### Example 1: worker jisne apna UPI account band kiya

Payroll mein rate 6500 aur ek UPI address hai. Aaj ke record mein rate 6500 hai, `upi` `null` hai, aur phone hai hi nahi. Rate barabar hai, `null` address se alag hai, aur phone ki baat hi nahi aati. Patch hai `upi: null`.

**Kyun ye example?** Ismein wo teen case hain jo sabse zyada ulajhte hain: barabar, khaali kiya gaya, aur bheja hi nahi gaya.

### Brute force

Dono taraf ko worker, field aur value ki lines mein likho, aur apni har line ko unki sab lines mein dhoondho. Jawab sahi hai, par har line har doosri se milti hai.

### Optimal

Dict mein worker ka record dekho. Aaj ke record mein jo fields sach mein hain un par chalo, payroll ki value ya `None` lo, milao, aur jo alag ho use jama karo. `skills` ke liye sorted lists milao.

## Code likho

Input padho, `changes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for f fields sent hai aur extra space O(f) hai.

Aam galti: `if value and value != before` likhna. Sambhal kar likha lagta hai, par phir koi field kabhi khaali, `0` ya false nahi ho sakta.

**Jo bheja gaya use milao, aur sirf usi ko.**
