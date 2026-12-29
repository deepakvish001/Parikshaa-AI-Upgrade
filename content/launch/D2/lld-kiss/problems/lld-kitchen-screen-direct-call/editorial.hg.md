## Samasya

**Kitchen ko pata chalne do ki dish ready hai ye kisi waiter ne dekha ya nahi.**

```text
Input              Output
8                  [north] new 1 dosa
kitchen north      1
order north dosa   [north] new 2 idli
order north idli   2
look north no      [north] ready 1 dosa
ready north 1      waiting
look north yes     [north] ready 2 idli
ready north 2      served
open north         1
```

Pehla `ready` dikhta hai par koi nahi dekhta, isliye order 1 wait karta hai. Doosra dekha jaata hai, isliye order 2 band hota hai.

## Samasya samjho

- Sirf `ready` ka jawab kuch tay karta hai. Baaki dikha kar bhula diye jaate hain.
- `ready` aur `cancel` order ko ek hi tarah band karte hain.
- Program message ko `show` ke waqt likhta hai, isliye unka kram test hota hai.

> **Note:** `Screen` interface rehta hai. Kitchen ab bhi nahi jaanti ki uske paas kaisi screen hai.

## Hal tak pahuncho

### Example 1: ek order aur ek screen jise koi nahi dekhta

`order` `new 1 tea` dikhata hai. `ready` apna message dikhata hai, false paata hai aur order khula chhodta hai. Phir waiter dekhta hai: `ready` message phir dikhata hai, true paata hai, order band karta hai, aur kuch khula nahi bacha, isliye `all clear` aata hai.

**Kyun ye example?** Ek hi call ke do nateeje hain, aur fark sirf screen ke jawab se aata hai.

### Brute force

Bus mein reply topic jodo, ya har event mein callback. Tab do queue hain aur un replies ki state jo aayi nahi, sirf ek true ya false laane ke liye.

### Optimal

Bus hatao aur screen ko field mein rakho. `ready` `show` ko call karta hai, nateeja dekhta hai, phir order band karta hai. Ek chhota private method order band karke `all clear` dikhata hai, `ready` aur `cancel` dono ke liye. Ye shape sahi hai kyunki listener ek hai: call batati hai kise bataya, kab, aur kya wapas aaya. Kabhi doosra listener aaya to unki list jaldi jud jaati hai.

```text
   Kitchen                       «interface»
   order(dish)      ---------->    Screen
   ready(number)      calls      show(text): seen?
   cancel(number)                     ^
   openOrders()                       |
                                 the program's screen
```

## Code likho

Ek `Kitchen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) for a message hai aur extra space O(n) for the open orders hai.

Aam galti: Pehle order band karna aur message baad mein dikhana. Tab `all clear` jaldi aa jaata hai, aur jo order kisi ne nahi dekha wo kho jaata hai.

**Us listener ke liye banao jo hai, un das ke liye nahi jo tum soch rahe ho.**
