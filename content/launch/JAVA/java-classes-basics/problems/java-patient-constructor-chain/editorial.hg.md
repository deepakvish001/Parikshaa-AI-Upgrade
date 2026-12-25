## Samasya

**Teen constructors store aur check karne ki ek hi jagah kaise share karte hain?**

```text
Input            Output
2                full
3 asha 34 bone   asha 34 bone
1 ravi           full
                 two
                 one
                 ravi 0 general
```

`ravi` ke liye one-value constructor two-value wale ko call karta hai, jo three-value wale ko. Wo store karke pehle `full` print karta hai, phir control lautta hai aur `two` aur `one` aate hain.

## Samasya samjho

- Shabd sabse bade constructor se sabse chhote ki taraf nikalte hain.
- `0` se `120` ke bahar ki age `0` store hoti hai, file kaise bhi khuli ho.

> **Note:** input ward na de to ward `general` hota hai.

## Hal tak pahuncho

### Example 1: naam aur age

`lata` aur `60` se file kholo. Two-value constructor `this("lata", 60, "general")` chalata hai. Full wala teeno values store karke `full` print karta hai. Wapas two-value wale mein `two` print hota hai. File `lata 60 general` dikhti hai.

**Kyun ye example?** isse dikhta hai ki `this(...)` ke baad wali line doosre constructor ke khatam hone tak rukti hai.

### Brute force

Har constructor teeno fields set karke saare shabd khud print kar sakta tha. Tab age ka rule teen baar likha hota, aur limit badalne par saari copies dhoondhni padti.

### Optimal

Full constructor pehle likho; sirf wahi fields set karta aur age check karta hai. Two-value constructor `general` deta hai, one-value constructor age `-1` deta hai, aur dono `this(...)` se kaam aage bhejte hain. Java ko ye call pehla statement chahiye, to uske baad ka har print bade constructor ke poora hone par hota hai.

## Code likho

Ek `Patient` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: one-value constructor ko seedha full wale par bhej dena. Fields wahi rehte hain, par chain chhoti ho jaati hai aur `two` wali line kabhi nahi aati.

**Store aur check ek constructor mein karo, baaki usi tak pahunchayein.**
