## Samasya

**Aisi tiles ka area aur kharcha jodo jinki shape estimate ko pata nahi.**

```text
Input           Output
4               20000
square 50 4     600
rect 100 50 2
area
cost 300
```

Chaar square 10000 dete hain aur do rectangle 10000. Milkar 2 square metre, aur 300 rupaye har ek ke, to 600.

## Samasya samjho

- `Tile` batati hai ki har tile kya kar sakti hai, kaise ye chhod deti hai.
- Side, length aur cut ek shape ki andar ki baatein hain. `Estimate` unhe kabhi nahi dekhta.
- Rounding paise ki baat hai, tile ki nahi, isliye wo sirf `cost` mein hoti hai.

> **Note:** Isi ko abstraction kehte hain: jo user ko chahiye wahi rakho, baaki ek naam ke peeche chhupa do.

## Hal tak pahuncho

### Example 1: ek chhoti balcony

20 side ki teen square tiles mein har ek 400 ki hai, kul 1200. 30 aur 10 ka ek rectangle 300 jodta hai, to total 1500. 40 rupaye square metre par cost theek 6 hai.

**Kyun ye example?** Har kism par alag round karte to 4.8 ka 5 aur 1.2 ka 2 banta, milkar 7. Ye ek rupaya zyada hai, isliye round ek baar karo.

### Brute force

Sides ko `Estimate` mein rakho aur har shape ke liye `if` se formula chuno. Square aur rectangle par chalta hai. Program ke `CornerTile` ka koi `if` nahi, to uska area kho jaata hai, aur har nayi shape par `Estimate` phir khulta hai.

### Optimal

Har shape ko khud `area()` ka jawab dene do. `Estimate` jawab ko count se guna karke ek jod rakhta hai. Bahar se har tile ek jaisi dikhti hai, isliye code ki ek line sabke kaam aati hai, aur nayi shape sirf ek nayi class hai.

```text
          «abstract»
             Tile  <------------ Estimate
            area()     adds      add(tile, count)
          ^    ^    ^            totalArea, cost
          |    |    |
  SquareTile RectTile CornerTile (the program's)
```

## Code likho

Ek `Estimate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: Ye poochhna ki tile kis class ki hai, ya bahar se uski side padhna. Tab estimate har shape par tika hota hai, aur abstract class bekaar padi rehti hai.

**Jo chahiye use abstract method ka naam do, aur kaise ye har class ko tay karne do.**
