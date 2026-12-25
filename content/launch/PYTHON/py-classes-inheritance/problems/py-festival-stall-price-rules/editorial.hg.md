## Samasya

**Ek stall kisi bhi price rule ke saath kaise kaam kare, chahe wo kisi aur ne likha ho?**

```text
Input              Output
1 5                50
free 3             40
sell 1 10 7        10
also 1 off 30 15   60
quote 1 10 7
rule 1 plain
sell 1 5 2
```

10 wale saat items par har 3ra free ho to 50 lagte hain. Off rule do baar 15 kaat kar 40 maangta hai, to dono mein best 40 hai. `rule 1 plain` ke baad 5 wale do items 10 ke hain, aur total 60 hai.

## Samasya samjho

- `total` mein sirf asli sales judti hain, quotes nahi.
- Stall ka rule kabhi bhi badla ya wrap kiya ja sakta hai.

> **Note:** program apni class ke rules bhi deta hai, isliye rule ka type check karoge to fail hoga.

## Hal tak pahuncho

### Example 1: lapetne ke do tareeke

Ek plain stall lo, `price` 20 aur `qty` 2. Pehle 30 ka coupon aur phir `also free 2` lagao to min(10, 20) = 10 milta hai. Ulta order, pehle `also free 2` aur baad mein coupon, min(40, 20) - 30 maangta hai, jo 0 se neeche hai, to 0.

**Kyun ye example?** ye dikhata hai ki rules ek doosre par layers ki tarah chadhte hain.

### Brute force

Nested tuples par ek function jisme har kind ke rule ka `if` ho, wahi jawab deta hai. Par har naye rule ke liye wo function badalna padta hai, aur bahar ka rule to jud hi nahi sakta.

### Optimal

Ye composition ke saath strategy wala idea hai. Stall ke paas rule hai aur wo har baar attribute padh kar `self.rule.amount` call karta hai. Python ko base class nahi chahiye: `amount` wali koi bhi cheez fit hoti hai, yahi duck typing hai. `BestOf` aisa rule hai jo doosre rules rakhta hai aur minimum deta hai, isliye nest ho sakta hai. `RULES` shabd ko class banata hai, aur us class ko numbers ke saath call karne se object banta hai. Ek call ka time layers ki ginti jitna hai, lagbhag 60 tak.

## Code likho

Ek `Stall` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d) hai aur extra space O(n + q) hai.

Aam galti: `__init__` mein `rule.amount` save kar lena, to maalik ke badalne ke baad bhi stall purana rule chalata hai.

**Object ko uska behaviour ek part ki tarah do, aur har baar naam se call karo.**
