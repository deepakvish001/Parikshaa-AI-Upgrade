## Samasya

**Baari baari se andaaza lagao ki har subah kaunsi chidiya thi, aur un andaazon se rates banao.**

```text
Input                Output
1                    0.751576 0.248424 0.500000
2 1 0.60 0.40 0.50
8 2
10 10
```

Dono subah ek doosre ka ulta hain, isliye shares 0.919294 aur 0.080706 hain, aur naye rates 0.751576 aur 0.248424 bhi ek doosre ka ulta hain.

## Samasya samjho

- Teeno nayi values unhi shares se aati hain; koi nayi value doosri nayi value ka istemal nahi karti.
- Rates mein awaazein judti hain, isliye lambi subah ka vazan zyada hai. Mix $q$ subahon ko ginta hai.
- Clip agle round ke logs ko finite rakhta hai.

> **Note:** Do chidiyon ke pehle andaaze aapas mein badal do to jawab bhi badal jaata hai. Tareeka do groups dhoondhta hai; unke naam use nahi pata.

## Hal tak pahuncho

### Example 1: haath se ek round

Rates 0.8 aur 0.4, mix 0.5. 2 mein se 2 lambi awaaz wali subah 0.64 ke saamne 0.16 deti hai, isliye share 0.8. 1 mein se 0 wali subah 0.2 ke saamne 0.6 deti hai, isliye share 0.25. A ke liye jod: 1.6 + 0.25 = 1.85 mein se 1.6 lambi awaazein, isliye naya rate 0.864865. Mix (0.8 + 0.25) / 2 = 0.525 hai.

**Kyun ye example?** Subahon ki lambai alag hai, isliye joda hua rate aur rates ka average (0.761905) alag hain.

### Brute force

Plain Python mein logs ke saath subah dar subah chalo. 20,000 subah aur 100 rounds par ye bees lakh fractions hain, har ek mein kai logs: kuch second.

### Optimal

Dono hisson ke ratio ka log hai mix ka log odds, plus lambi awaazein guna ek number, plus chhoti awaazein guna doosra number. Ye array ki ek line hai. Logistic function use share banata hai, aur ulta sign doosri chidiya ka share deta hai bina chhoti values khoye. Dot products se jodi hui ginti milti hai.

## Code likho

Input padho, `learn_two_birds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · rounds) hai aur extra space O(n) hai.

Aam galti: Har subah poori ki poori zyada sambhav chidiya ko de dena. Wo alag tareeka hai, aur lagbhag barabar wali subah rates ko bahut door kheench deti hain.

**Subahon ko likelihood se baanto, phir awaazein aise gino jaise shares asli hon.**
