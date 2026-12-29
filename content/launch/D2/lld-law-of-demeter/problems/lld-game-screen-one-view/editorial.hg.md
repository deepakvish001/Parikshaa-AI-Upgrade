## Samasya

**Screen aur game ke beech saat sawaal rakho, aur unke peeche bag ko badalne do.**

```text
Input            Output
8                4
game hall 2 3    0
pick rope 4      hall 20 hp 0 foes
pick apple 5     rope 4, free 0
show             -
room cave        safe
link hall cave   yes
foe hall 6       yes
show             yes
                 hall 20 hp 1 foes
                 rope 4, free 0
                 cave
                 leave
```

Chaar rope size 3 ke do pockets bhar dete hain, isliye 0 apple aate hain. Foe aane ke baad screen ko ek foe, koi shield nahi aur ek exit dikhta hai: `leave`.

## Samasya samjho

- `GameView` ye batata hai ki screen ko kya jaanna hai, ye nahi ki game kaise bana hai.
- Ek pocket mein ek hi cheez hoti hai. Isliye n nag wali cheez n bhaag size pockets leti hai, upar round karke.
- `exits()` aur `items()` har baar nayi list dete hain, kyunki caller use badal sakta hai.

> **Note:** Jo ek object poore samooh ke liye jawab de, use facade kehte hain. Isse Law of Demeter bhi aasaan hota hai: screen ka ek hi padosi hai.

## Hal tak pahuncho

### Example 1: size 4 ke 3 pockets wala bag

6 lamp uthao: do pockets, ek free. 7 rope uthao: 4 aate hain. 2 lamp girao: 4 lamp ek pocket lete hain, isliye ek phir free hai. Ab 4 aur rope aate hain.

**Kyun ye example?** Free pocket mil jaata hai jabki kisi pocket ko naam se chhua nahi gaya; sirf ek ginti badli.

### Brute force

Khodne wali screen rakho aur use pockets sikhao. Tab wahi niyam game mein bhi hai aur screen mein bhi, aur recorded game dikhaya hi nahi ja sakta.

### Optimal

`Bag` har cheez ki ginti rakhta hai aur usi se pockets nikaalta hai. `Game` ke paas rooms, health aur bag hain, aur wo har sawaal sahi hisse ko deta hai. `Screen` view rakhta hai aur har call par poochta hai, isliye use update nahi chahiye.

```text
   Screen ------- asks ------> «interface» GameView
   top, bag, doors, advice      place, health, foes, exits,
                                items, carried, freePockets
                                   ^               ^
                                   |               |
              commands ------->  Game          Recording
                                 |    |        (the program's)
                                 |    +-----> Bag
                                 |            add, removeOne, count
                                 +-> Room 1..*  (doors, foes)
```

## Code likho

Ek `Screen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) for a screen with k kinds and exits hai aur extra space O(k) hai.

Aam galti: Teen lines ke liye sawaal poochna aur chauthi mein shield ke liye bag ke andar dekhna. Asli games par chalta hai, aur bina bag wale pehle view par fail.

**Kuch sawaal dikhao aur hisse chhupao.**
