## Samasya

**One to many link ko sach rakho aur limit kabhi mat todo.**

```text
Input              Output
7                  ok
doctor rao 2       ok
accept rao amit    same
move bela rao      full
accept rao amit    amit bela
accept rao chand   -
patients rao
whose chand
```

Dono jagah bhar jaati hain. `amit` pehle se wahan hai, isliye word `same` hai, `full` nahi. `chand` ko `full` milta hai, aur uska doctor khaali rehta hai.

## Samasya samjho

- Doctor ke paas list aur limit hai, patient ke paas ek field.
- Mana hui call ke baad har object waisa hi rehna chahiye jaisa tha, purana doctor bhi.
- Raasta `accept`, `moveTo` ya `handOver` koi bhi ho, limit teeno par lagti hai.

> **Note:** Limit doctor ka niyam hai, isliye use sirf doctor check karta hai.

## Hal tak pahuncho

### Example 1: hostel ki do lunch tables

Table 1 par Om, Pia aur Raj hain, table 2 par ek jagah khaali hai. Table 1 apne log deti hai. Om jaata hai, table 2 full ho jaati hai, Pia aur Raj ko mana hota hai aur wo usi kram mein baithe rehte hain. Jawab 1 hai.

**Kyun ye example?** Isme dono baatein dikhti hain: jo gaya wo yahan se hata, jise mana hua wo hila hi nahi.

### Brute force

Har caller jodne se pehle size ko limit se milaye. Ek jagah chalta hai, doosri jagah bhool jaate hain, aur dono taraf ki baat alag ho jaati hai.

### Optimal

`accept` pehle `same` dekhta hai, phir `full`, aur tabhi purana link khatam karke naya banata hai. `moveTo` sawaal `accept` ko de deta hai, `leave` `release` ko, aur `handOver` list ki copy ke har patient ke liye `accept` call karta hai. Is tarah link banane ka ek hi method hai aur khatam karne ka bhi ek.

```text
   Doctor  <------------------->  Patient
   name()         0..1    0..limit   name()
   patients()                        doctor()
   accept(patient)   <--- asks ---   moveTo(doctor)
   release(patient)  <--- asks ---   leave()
   handOver(other)
```

## Code likho

Ek `Doctor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a call, k patients of a doctor hai aur extra space O(k) hai.

Aam galti: Pehle `patient.leave()` call karna aur limit baad mein dekhna. Naya doctor full nikla to patient purana doctor bhi kho deta hai.

**Pehle poocho ki ho sakta hai ya nahi, phir badlo, aur ye ek hi jagah karo.**
