## Samasya

**Counter ko stock seedha istemal karne do, jawab pehle jaise hon aur calls kam se kam.**

```text
Input           Output
6               sold
put a soap 8    6
put b soap 3    3
sell 1 soap 2
left 1 soap
use 1 b
left 1 soap
```

Aath mein se do gaye to chhe bache. Phir counter ko stock `b` milta hai, aur agla sawaal wahan jaata hai, isliye jawab 3 hai.

## Samasya samjho

- Jo callers ko dikhta hai wo wahi rahe: words, unka kram, aur unknown item ke liye 0.
- Jo unhe nahi dikhta wo badal sakta hai: call kitni classes se guzarti hai.
- Stock sabka hai, isliye count sirf us pal sach hai jab poochha gaya.

> **Note:** Layer apni jagah tab kamaati hai jab wo kuch tay kare ya kuch chhupaye. In dono ne bas ye chhupaya ki unmein kuch hota hi nahi.

## Hal tak pahuncho

### Example 1: do kamron wali school ki dukaan

Kamre `a` mein 12 pen hain. 12 bechne par bina kisi call ke `limit` aata hai. 10 bechne par ek count aur ek change, aur 2 bachte hain. 3 bechne par ek count aur jawab `short`. Kul 2 counts aur 1 change.

**Kyun ye example?** `sell` ke har raaste mein calls ki ginti alag hai.

### Brute force

Layers rehne do aur har ek ko nayi zarooratein sikhao: teen classes mein `useStock`, aur ek sawaal jo "known" aur "kaafi" saath bataaye, do baar aage badhaya hua.

### Optimal

Beech ki wo lines dhoondho jo kuch tay karti hain. Do hain, limit aur 0. Unhe `Counter` mein le jao, use stock ko call karne do, aur layers delete karo. Ab stock ek hi field mein hai, isliye use badalna ek assignment hai. Count ek local variable mein hai, isliye ek sawaal kaafi hai.

```text
  before:  Counter --> StockService --> StockGateway --> Stock
             |                                             ^
             +---------------------------------------------+

  after:   Counter ----------------> «interface» Stock
           left, sell, restock       count(item)
           useStock                  change(item, by)
                                           ^
                                           |
                                    Shelf (the program's)
```

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Layers ko bina padhe delete karna. 10 ki limit gaayab ho jaati hai, aur kisi ko pata nahi chalta jab tak koi pachaas na khareed le.

**Layer hatane se pehle usme wo ek line dhoondho jo sach mein kuch karti hai.**
