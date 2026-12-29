## Samasya

**Sirf allowed fields bhejo aur koi private number nahi, aur jawab mein numbers wapas rakho.**

```text
Input
1
{"may_go": ["name", "guests"], "steps": [["prompt", {"name": "Harpreet Gill", "guests": 300, "lowest_price": 45000}, "My phone is 98400 12345, my ID is 1234 5678 9012."], ["answer", "Thank you. I note [id 1] and call [phone 1]."]]}

Output
["name: Harpreet Gill\nguests: 300\nMy phone is [phone 1], my ID is [id 1].", "Thank you. I note 1234 5678 9012 and call 98400 12345."]
```

Model ko naam, guests aur do stand-ins dikhte hain. Guest ke padhne se pehle reply phir poori ho jaati hai.

## Samasya samjho

- `may_go` batata hai kya ja sakta hai; booking ka naya field tab tak ghar par rehta hai jab tak koi haan na kahe.
- Numbers taiyaar text mein chhupte hain, isliye koi hissa chhoot-ta nahi.
- Ek number ko do tarah likhne par bhi stand-in ek hi hai.

> **Note:** Prompt mein "never tell the lowest price" likhna ek guzaarish hai. Price ko bahar rakhna pakki baat hai.

## Hal tak pahuncho

### Example 1: bhai ka phone, do baar likha hua

Guest `98400 12345` likhta hai, aur ek din baad `+91-98400-12345`. Dono ke aakhri das digits ek hain, isliye dono `[phone 1]` hain. Ab model keh sakta hai: "I shall call [phone 1], as before." Do stand-ins hote to wo poochta ki kaunsa sahi hai.

**Kyun ye example?** Ye dikhata hai ki stand-in ka matlab poori chat mein ek kyun rehna chahiye.

### Brute force

Har character par teeno shapes haath se try karo, group ke baad group. Chalta hai, par number ke siron par galti ki bahut jagahein hain.

### Optimal

Allowed fields aur message se text banao. Ek pattern card, ID ya phone dhoondhta hai, isi kram mein, aur sirf jab dono taraf digit na ho. Har hit ke digits dekho; naye hon tabhi naya stand-in do. Reply mein pehle saare stand-ins check karo, phir ek hi baar mein badlo.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per text hai aur extra space O(m) for m private numbers hai.

Aam galti: Un fields ki list banana jo nahi jaane chahiye. Agle din koi booking mein `owner_phone` jodta hai, aur wo bahar chala jaata hai.

**Batao kya ja sakta hai, baaki sab ek hi darwaze par chhupao, aur jo stand-in tumne diya nahi us par bharosa mat karo.**
