## Samasya

**Jis score ko bahar ka code sirf padh sakta hai, use child class kaise badle?**

```text
Input    Output
90 5 4   100
1 1 25   0
2 2 9    70
1 2 30   100
1 1 40   25 0
```

Red 90 se shuru hota hai, to 25 ke award mein 10 judte hain aur 15 kho jaate hain. Blue 5 se 0 par aata hai. Red 70 par girta hai, phir 40 milne par 100 hota hai aur 10 aur katte hain, to red ne kul 25 khoye.

## Samasya samjho

- `award` aur `fine` child mein naye hain; base class sirf padh sakti hai.
- `lost()` sirf upar ki limit par kate points ginta hai, zero par kate hue nahi.

> **Note:** har board ka apna counter hai.

## Hal tak pahuncho

### Example 1: aisa award jo fit nahi hota

80 wala board lo. `award(50)` 130 maangta hai. Score 100 ho jaata hai aur counter 30 badhta hai. Phir `fine(100)` se 0 milta hai. Phir `award(10)` se 10 hota hai aur counter 30 hi rehta hai, kyunki kuch nahi kata.

**Kyun ye example?** counter tabhi badhta hai jab upar wali limit lagti hai.

### Brute force

Child score ki apni copy rakh kar `points` ko ignore kar sakta hai. Par `show` base ka `total()` padhta hai, to print hone wala number kabhi badlega hi nahi. Score ek hi hona chahiye, wahi jo base mein hai.

### Optimal

`points` protected hai, isliye `PrefectBoard` ka code use seedha padh aur likh sakta hai. `award` jodta hai, aur result 100 paar kare to extra `cut` mein daal kar 100 set karta hai. `fine` ghatata hai aur negative score ko 0 par le aata hai. `cut` child ka private member hai.

## Code likho

Ek `PrefectBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: counter ko `static` banana, jisse red aur blue ek hi counter share karte hain.

**Protected matlab paraayon ke liye band aur parivaar ke liye khula.**
