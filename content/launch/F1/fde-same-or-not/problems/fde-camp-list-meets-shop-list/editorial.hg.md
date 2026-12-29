## Samasya

**Patient ko customers mein dhoondho, sabse mazboot field pehle, aur pehle ke step ka mila hua kabhi mat khoo.**

```text
Input
1
{"patients": [{"id": "c1", "phone": "9820012345", "email": "asha@mail.example", "name": "asha rao", "city": "satara"}, {"id": "c2", "phone": "9000000001", "email": "lata@mail.example", "name": "lata kale", "city": "karad"}, {"id": "c3", "phone": "9000000002", "email": "om@mail.example", "name": "om patil", "city": "wai"}], "shop": [{"id": "s1", "phone": "9820012345", "email": "a.rao@mail.example", "name": "asha s rao", "city": "satara"}, {"id": "s2", "phone": "9111111111", "email": "lata@mail.example", "name": "lata kale", "city": "pune"}]}

Output
{"how": "phone", "ids": ["s1"], "patient": "c1"}
{"how": "email", "ids": ["s2"], "patient": "c2"}
{"how": "new", "ids": [], "patient": "c3"}
```

c1 ka faisla phone se hota hai aur c2 ka email se. c3 ke liye kisi step mein koi nahi milta, isliye wo naya customer hai.

## Samasya samjho

- Ek fit par khoj khatam. Kai fit use sirf chhota karte hain.
- Kisi step mein koi fit na hona chuppi hai, "nahi" nahi: log email badalte rehte hain.
- `ask` batata hai ki kin logon ke baare mein poochhna hai, taaki front desk zero se shuru na kare.

> **Note:** Gino ki har step ne kitne patients ka faisla kiya. Zyada tar "name and city" se aaye hon to manager ko batao ki match kamzor hai.

## Hal tak pahuncho

### Example 1: ek phone wale bhai behen

Phone s1 (Asha) aur s2 (Usha) par jamta hai. Email un mein se kisi par nahi, isliye dono bache rehte hain. Name `usha rao` aur city sirf s2 par jamte hain.

**Kyun ye example?** Agar email wala step dono ko hata deta, to name phir se poore shehar mein dhoondhta.

### Brute force

Teeno steps ko cases ke ped ki tarah chalao, har step apni list ke saath agle ko bulaata hai. Jawab sahi hai, par ant ke rules us step se door likhe hain jisne unhe banaya.

### Optimal

Candidates ki ek hi list rakho. Patient mein field na ho to step chhod do. Warna fits chuno. Ek: wahi return karo. Do ya zyada: wahi nayi list hai. Koi nahi: list ko mat chhuo. Ant mein ek flag batata hai ki list kabhi chhoti hui thi ya nahi.

## Code likho

Input padho, `find_customer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per patient hai aur extra space O(s) hai.

Aam galti: `None` ko `None` se milaana. Camp ke aadhe patients ke paas email nahi hota, isliye wo bina email wale saare customers par jam jaate hain.

**Baad ka field candidates mein se chun sakta hai, par jo bahar ho gaye unhe wapas nahi la sakta.**
