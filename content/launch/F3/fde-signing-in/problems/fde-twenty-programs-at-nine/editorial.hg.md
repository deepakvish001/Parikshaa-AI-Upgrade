## Samasya

**Saare programs ko ek token aur ek chalta hua sign in share karne do.**

```text
Input
1
{"drops": [4], "signins": [{"takes": 3, "ok": true}], "programs": [{"at": 0, "takes": 2}, {"at": 5, "takes": 2}]}

Output
{"programs": [[200, 2], [200, 12]], "signins": 1}
```

Sample 1 mein sirf ek program mana hota hai, isliye kaise bhi sign in karo chalta hai. Mushkil tab hai jab do saath hon, jaise sample 2 mein.

## Samasya samjho

- `refused` batata hai ki program ke paas kaunsa token tha, ye nahi ki desk ka token kharaab hai.
- Program renewal ke bahut baad bhi mana ho sakta hai.
- Error bhi ek result hai, aur token ki tarah share hota hai.

> **Note:** Yahi shakal har us jagah kaam aati hai jahan kai log ek slow cheez maangte hain: price list, file, exchange rate.

## Hal tak pahuncho

### Example 1: program A aur B, second 1 aur second 9 par mana hue

A `t0` ke saath aata hai. Desk ke paas `t0` hai, isliye wo sign in shuru karta hai, jo 4 par `t1` deta hai. B 9 par `t0` ke saath aata hai. Desk ke paas `t1` hai, jo alag token hai, isliye B ko wo turant milta hai.

**Kyun ye example?** Is comparison ke bina B phir sign in karta aur A ka chalta token khatam kar deta.

### Brute force

Poori subah ko events ki list ki tarah chalao, ek flag aur intezaar karne walon ki list ke saath. Jaanchne ke liye achha hai, par asli desk events ko aane se pehle nahi dekh sakta.

### Optimal

Chalte sign in ko ek task ki tarah rakho. Jise na task mile na kaam ka token, wo use banata hai, aur sab use await karte hain. asyncio sabko wahi result ya wahi error deta hai. Khatam hone par task khud ko hata deta hai.

## Code likho

Ek `TokenDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) per case, beside the driver's clock hai aur extra space O(1) hai.

Aam galti: Sirf lock lagana. Safal hone par chalta hai, kyunki line mein agla naya token dekh leta hai. Fail hone par line ka har ek phir try karta hai, bees baar.

**Sirf result nahi, chalta hua kaam bhi share karo.**
