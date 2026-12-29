## Samasya

**Token do, har department ka bulane ka kram rakho, aur har bulaya token ek baar dikhao.**

```text
Input               Output
11                  yes
dept eye            yes
dept bone           eye-1
arrive eye asha     eye-2
arrive eye ravi     bone-1
arrive bone meena   none
arrive bone asha    yes
emergency ravi      eye-2 eye-1
waiting eye         eye-2
next eye            bone-2
move asha bone      eye:eye-2
board
```

Ravi emergency bana, isliye `eye-2`, `eye-1` se pehle hai aur bulaya jaata hai. Asha ko `bone` ne pehle mana kiya tha, isliye move par use uska agla number `bone-2` milta hai.

## Samasya samjho

- Number department ka hota hai, desk ka nahi, aur class variable ka to kabhi nahi.
- Patient zyada se zyada ek jagah wait karta hai, isliye desk ko patient se department ka ek map chahiye.
- Board ko sirf asli call ka pata chalta hai.

> **Note:** Code se pehle ye baantna zor se bolo; 90-minute round mein isse aakhri tees minute bachte hain.

## Hal tak pahuncho

### Example 1: do darwaazon wala chhota clinic

Darwaaza x par token 1 se 4 hain. Token 3 emergency banta hai, phir token 1. Kram 3, 1, 2, 4 hai. Token 1 darwaaze y par jaata hai, jahan ek emergency hai, aur wahan doosra khada hota hai. Darwaaza x par ab 3, 2, 4 hain.

**Kyun ye example?** Isme emergency ke dono niyam dikhte hain, ek darwaaze ke andar aur do ke beech.

### Brute force

Saare patients ki ek list rakho jisme department, flag aur do samay hon, aur har sawaal par sort karo. Jawab sahi aate hain, par har niyam ek lambi class mein hai aur har badlaav use poora chhoota hai.

### Optimal

`Department` ke paas ginti, urgent line aur normal line hai, aur wo poora kram batata hai. `QueueDesk` department dhoondhta hai, galat call mana karta hai aur board ko batata hai. Move purane department se poochta hai ki emergency tha ya nahi aur wahi aage deta hai, isliye koi niyam do baar nahi likha jaata.

```text
   «interface»
     Board <----------- QueueDesk
  show(dept, token)     arrive, emergency, move, leave,
        ^               callNext, waiting
        |                   |
     WallBoard              | 0..*
  (the program's)       Department
                        name, last number,
                        urgent line, normal line
```

## Code likho

Ek `QueueDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a call hai aur extra space O(n) hai.

Aam galti: `move` ko `leave` aur `arrive` se banana. Saaf reuse lagta hai, par do calls ke beech emergency kho jaati hai.

**Niyam wahan rakho jahan uska data hai, aur desk chhota rehta hai.**
