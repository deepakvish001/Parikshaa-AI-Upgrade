## Samasya

**Aise drinks banao jo doosre drinks se ban sakein, aur ek machine jiska stock hamesha theek rahe.**

```text
Input                          Output
11                             14
new 20 5                       20
drink latte 2 milk 6 beans 3   2
refill milk 14                 ok
refill beans 30                low milk 2 cups 0
cups latte                     ok
make latte                     short
make latte                     milk
make latte                     2
missing latte                  latte
left milk
menu
```

Milk 14, 8, 2 hota hai. Doosra cup level 5 ko paar karta hai, isliye ek message hai. Teesra cup short hai aur kuch nahi leta.

## Samasya samjho

- Drink do sawaalon ka jawab deta hai, apna naam aur apni zaroorat. Machine aur kuch nahi poochti.
- Extra ke andar doosra drink hota hai aur wo uske jawab mein jodta hai, isliye extra par bhi extra lag sakta hai.
- Watcher ko level paar hone par bataya jaata hai, har kam wale cup par nahi.

> **Note:** Drink par extra lagao to wo phir ek drink hai. Isliye na machine ko aur na `DoubleDrink` ko koi khaas case chahiye.

## Hal tak pahuncho

### Example 1: thele ki adrak wali chai

Chai ko 4 water chahiye, aur extra 1 ginger jodta hai. Tanks: water 10, ginger 1, low level 5. Ek cup ke baad water 6 aur ginger 0 hai. Water 5 se neeche nahi gaya, aur ginger pehle se neeche tha, isliye kisi ko nahi bataya jaata. Agle cup mein ginger kam hai, aur water 6 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki sirf level paar hona bataya jaata hai aur short cup kuch nahi leta.

### Brute force

Machine mein recipes ki table rakho, har extra ka ek column. Do extra, ek double, extra wala double: har mel ek nayi row ban jaata hai, aur kisi aur ke likhe drink ki koi row hi nahi.

### Optimal

Har tarah ka drink `Drink` ke peeche ek chhoti class hai. `make` ke teen kadam hain jo aapas mein nahi milte: sab jaancho, sab lo, batao. Isliye mana kiya hua cup kuch nahi badalta, aur watcher ko hamesha theek haalat wali machine milti hai.

```text
   Watcher <------ CoffeeMachine -------> «interface» Drink
  low(i, left)     tanks, menu     0..*    name, needs
                                          ^     ^     ^
                                          |     |     |
                                BaseDrink | WithExtra | DoubleDrink
                                own map   |     |     | (the program's)
                                          |     v
                                          +-- a Drink inside
```

## Code likho

Ek `CoffeeMachine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log k) for a cup hai aur extra space O(d · k) hai.

Aam galti: `needs()` se drink ka apna map return karna. Lene wala usme sugar jodta hai ya double karta hai, aur seedhi recipe har sawaal par badhti jaati hai.

**Kisi aur ka code call karne se pehle apna badlaav poora karo.**
