## Samasya

**Kitne bhi gehre menu ko print karo aur path se entry dhoondho.**

```text
Input                 Output
6                     added
menu - lunch          added
dish - tea 10         added
dish lunch thali 70   added
dish lunch tea 12     at -
show -                canteen
dish - tea 15         .lunch
                      ..thali 70
                      ..tea 12
                      .tea 10
                      taken
```

`canteen` depth 0 par hai, uski entries 1 par aur `lunch` ki dishes 2 par. `canteen` ke liye doosri `tea` mana hoti hai, kyunki naam sirf ek menu ke andar unique hote hain.

## Samasya samjho

- `lines(depth)` entry ko batata hai ki wo kahan khadi hai. Use yaad rakhne ki zaroorat nahi.
- `find(path)` hamesha usi entry se shuru hota hai jisse poocha gaya, isliye khaali path wahi entry hai.
- Caller call ke baad bhi apni path list istemal karta hai.

> **Note:** Ye Composite pattern hai. Dish leaf hai, menu branch hai, aur dono ek hi vaada nibhaate hain.

## Hal tak pahuncho

### Example 1: chai ki dukaan ka board

`stall` mein `hot` hai, aur `hot` mein `chai 8`. `hot/chai` ke liye `stall` ko `hot` dikhta hai aur wo usse `chai` maangta hai. `hot` ko `chai` dikhta hai aur wo usse khaali path maangta hai. Dish khud ko return karti hai.

**Kyun ye example?** Kisi ko poora tree jaanna nahi pada, sirf agla naam.

### Brute force

Poore path se price tak ek table rakho. Phir print karna matlab slashes ginna aur kram sambhalna, aur do lines wali ya neeche kuch chhupane wali entry ki table mein jagah hi nahi.

### Optimal

Dono classes ko wahi teen methods do. Menu apna naam print karta hai aur har entry se `depth + 1` par uski lines maangta hai. Path ke liye wo pehle naam wali entry chunta hai aur baaki nayi list mein aage deta hai. Depth aur path arguments ban kar neeche jaate hain, isliye submenu akela bhi utna hi theek chalta hai.

```text
          «interface»
            Entry <-----------------+
   name, lines(depth), find(path)   | 0..*
     ^          ^          ^        |
     |          |          |        |
    Dish       Menu      Combo (the program's)
                |                   |
                +---- add(entry) ---+
```

## Code likho

Ek `Menu` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) to show, O(d * w) to find hai aur extra space O(n) hai.

Aam galti: Neeche sirf tab jaana jab entry `Menu` ho. Program ke combo ke neeche bhi ek dish hai, aur wo kabhi kisi ko nahi milegi.

**Apna ek kadam khud karo aur baaki agle object ko de do.**
