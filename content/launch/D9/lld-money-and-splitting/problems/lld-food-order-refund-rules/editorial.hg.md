## Samasya

**Order ko cart se delivery ya refund tak le jao, jabki daam, fee aur rules aas paas badalte rehte hain.**

```text
Input                     Output
11 5 300 40               ok
restaurant dosahut 4      ok
rider ravi                ok
dish dosahut dosa 70      140
add asha dosahut dosa 2   1
total asha                160
place asha                ok
bill 1                    76
cook 1                    cancelled
cancel 1                  84
status 1
earned
```

Bill 140 + 20 hai. Khaana banna shuru ho chuka hai, isliye 20 aur 56 wapas aate hain, aur app ke paas 84 rehte hain.

## Samasya samjho

- Place hone tak cart menu ke saath chalta hai; uske baad order ko kuch nahi hila sakta.
- Refund rule ek object hai. Order use number ki tarah apne saath rakh sakta hai.
- Rider tabhi tak order ka hai jab tak wo raaste mein hai.

> **Note:** Stages ek line mein hain: `placed`, `cooking`, `onway`, `delivered`, aur `cancelled` tak pehle teen se ja sakte ho.

## Hal tak pahuncho

### Example 1: chai ki dukaan jo office mein chai laati hai

Chai 10 ki hai aur cart mein teen hain. Daam 12 ho jaata hai, to cart 36 kehta hai. 5 ki fee ke saath order 41 par place hota hai. Daam 15 ho jaata hai; bill ab bhi 41 hai. Turant cancel karo to 41 wapas aate hain.

**Kyun ye example?** Isme daam ka wahi badlaav order place hone se pehle aur baad dono mein dikhta hai.

### Brute force

App mein ek map daam ka, ek stage ka, ek rider ka aur ek rule ka rakho. Phir har method wahi checks dohraata hai, aur ek bhoola hua map galat refund deta hai.

### Optimal

Teen chhoti classes kaam uthaati hain. `Cart` dishes jaanta hai aur daam restaurant se poochta hai. `Order` ko food, fee aur rule ek baar milte hain, wo apna stage rakhta hai aur khud batata hai ki agla step chalega ya nahi. `FoodApp` order dhoondhti hai aur riders deti hai. Kisne kitna kamaya, ek line mein likha jaata hai.

```text
  «interface» DeliveryFee <--- FoodApp ---> «interface» RefundRule
     fee(food, km)              |  |  |        refund(stage, food, fee)
       ^          ^             |  |  |           ^            ^     ^
  DistanceFee  FlatFee          |  |  |      StageRefund  KindRefund |
        (the program's)         |  |  |            (the program's)   |
        +-----------------------+  |  +------------+                 |
        v 0..*                     v 0..*          v 0..*            |
    Restaurant <--------------- Cart             Order  -------------+
    name, km, menu    1    dish: quantity        food, fee, stage,
    setDish, removeDish    live prices           rider, its own rule
```

## Code likho

Ek `FoodApp` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for a command, d dishes in a cart hai aur extra space O(n) hai.

Aam galti: Cancel karte waqt app se uska rule poochna. Tab tak sahi lagta hai jab tak place aur cancel ke beech rule na badle, aur phir purane customers ko naya rule mil jaata hai.

**Jo tay ho gaya wo order ka hai; jo abhi badal sakta hai wo menu ka.**
