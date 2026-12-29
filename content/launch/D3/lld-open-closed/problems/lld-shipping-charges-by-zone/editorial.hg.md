## Samasya

**Desk ko kisi bhi zone ka daam nikalne do, chahe wo zone jaana hua ho ya nahi.**

```text
Input               Output
6                   yes
city town 40        yes
state coast 60 25   40
charge town 800     110
charge coast 1200   town
cheapest 800        -1
charge moon 100
```

City 800 gram ke 40 leta hai, state zone 1200 ke 110. 800 ke liye city sabse sasta hai, aur `moon` par -1 aata hai.

## Samasya samjho

- Zone apne daam aur wazan ki seema khud jaanta hai. Desk inme se kuch nahi jaanta.
- `charge` aur `cheapest` ek hi method se poochte hain, isliye dono kabhi alag baat nahi kehte.
- Desk ke apne do niyam hain: naam alag hone chahiye, aur barabari par pehle wala zone jeetta hai.

> **Note:** Ye open/closed hai jisme har niyam ka apna object hai; isi ko strategy bhi kehte hain.

## Hal tak pahuncho

### Example 1: baarish ke din do zone

Ek hill zone jiska rate 20 hai aur ek city zone 45 ka. 2000 gram par unke jawab 40 aur 45 hain, isliye hill jeetta hai. Phir `rain 10` se hill ka jawab 50 ho jaata hai, aur city jeetta hai.

**Kyun ye example?** Desk ko baarish ke baare mein kisi ne nahi bataya. Use pata chala kyunki usne dobara poochha.

### Brute force

`charge` mein har zone naam ka `if` likho, aur `cheapest` mein jaane hue naamon ko milao. Har naya zone dono methods badalta hai, aur kisi aur ka likha zone istemal hi nahi ho sakta.

### Optimal

Har niyam ko uski class mein le jao. Desk zones ko naam se, judne ke order mein rakhta hai. `charge` sawaal aage bhej deta hai, aur `cheapest` saare zones par chalkar sabse kam daam rakhta hai; sirf usse sach mein kam daam use badalta hai, isliye barabari par pehle wala zone rehta hai.

```text
         «interface»
            Zone <--------------- ShippingDesk
        name, charge      0..*    addZone, charge, cheapest
        ^     ^     ^
        |     |     |
  CityZone StateZone HillZone (the program's)
```

## Code likho

Ek `ShippingDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a price, O(z) for the cheapest hai aur extra space O(z) hai.

Aam galti: Daam ko desk mein bachaakar rakhna. Bachaaya hua daam poochhne ke din sahi hai, par zone baad mein apna daam badal sakta hai.

**Har niyam ko uska apna ghar do, aur usse har baar poocho.**
