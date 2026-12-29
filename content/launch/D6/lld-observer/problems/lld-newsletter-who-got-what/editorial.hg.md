## Samasya

**Ek newsletter kitne bhi subscribers ko bataye, bina ye jaane ki wo kaun hain.**

```text
Input             Output
8                 yes
inbox asha        1
inbox ravi        yes
join asha         2
publish monday    monday tuesday
join ravi         tuesday
publish tuesday
show asha
show ravi
```

Monday ko list mein sirf asha hai, tuesday ko asha aur ravi. Isliye asha ke paas do issues hain aur ravi ke paas ek.

## Samasya samjho

- Jo join hue unke baare mein newsletter sirf `Subscriber` jaanta hai.
- `join` aur `leave` ka jawab batata hai ki list badli ya nahi.
- `received()` inbox ki tasveer deta hai, khud inbox nahi.

> **Note:** Isi ko observer pattern kehte hain: jiske paas khabar hai wo list rakhta hai, aur jise khabar chahiye wo khud us list mein aata hai.

## Hal tak pahuncho

### Example 1: hostel ka notice

Meena join karti hai, phir ek bell. Notice "water" jaata hai: list mein do hain, isliye 2 return hota hai, Meena "water" rakhti hai aur bell bajti hai. Meena leave karti hai. "power" ek ko jaata hai, aur Meena ke paas ab bhi sirf "water" hai.

**Kyun ye example?** Isse dikhta hai ki newsletter dono ke saath ek hi kaam karta hai, jabki dono apna alag kaam karte hain.

### Brute force

Newsletter khud har reader ke issues naam se rakhe. Jab tak sab readers inbox hain, chalta hai. Jis din koi reader bajna, ginna ya print karna chahe, `Newsletter` mein nayi branch lagegi.

### Optimal

Do classes, har ek ka ek kaam. `Newsletter` list ka maalik hai: kaun andar hai aur kis kram mein. `Inbox` apne issues ka maalik hai. Dono ke beech ek method hai, `receive`. Naye tarah ka subscriber matlab nayi class, aur `Newsletter` phir nahi khulta.

```text
   Newsletter  ------------->  «interface»
   join, leave        0..*      Subscriber
   publish                    receive(issue)
                                ^        ^
                                |        |
                             Inbox      Bell
                           received   (the program's)
```

## Code likho

Ek `Newsletter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a command hai aur extra space O(s + issues) hai.

Aam galti: `received()` se andar wali list hi de dena. Tab tak sahi lagta hai jab tak koi use sort ya khaali na kare, aur phir `receive` ke ek bhi call ke bina inbox badal jaata hai.

**Jo jaanna chahte hain unki list rakho, aur sabko ek hi tarah batao.**
