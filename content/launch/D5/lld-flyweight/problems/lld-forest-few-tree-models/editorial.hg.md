## Samasya

**Kam models se bahut saare trees draw karo, aur har model jitni der se ho sake load karo.**

```text
Input                    Output
9                        yes
plant 1 1 pine green 5   yes
plant 2 1 pine green 7   yes
plant 3 3 oak red 4      no
plant 2 1 oak red 9      green-pine@1,1,7 green-pine@2,1,9 red-oak@3,3,6
grow 2                   green-pine@1,1,7 green-pine@2,1,9
draw 1 1 3 3             2 5
draw 1 1 2 2             pine:green oak:red
counts
loads
```

Do pines aur ek oak ko do models chahiye. Pehle teen aur phir do trees draw hote hain, isliye `counts` 2 made aur 5 drawn batata hai.

## Samasya samjho

- Species aur colour model chunte hain. Jagah aur height tree ki apni hain.
- `made` store ka number hai, `drawn` ek forest ka.
- Plant karna sasta hai: wo paanch chhoti values likh leta hai.

> **Note:** Ye flyweight aur lazy loading saath mein hain. Ek copies bachata hai, doosra un models ko jinhe koi dekhta hi nahi.

## Hal tak pahuncho

### Example 1: player ke peeche ki pahaadi

Saamne 100 green pines aur peeche 100 brown teaks lagao, phir saamne ka hissa do baar draw karo. Ek model load hota hai, 200 drawings hoti hain. Jab player mudkar peeche ka hissa draw karta hai, tab doosra model load hota hai.

**Kyun ye example?** Ye teen gintiyon ko alag karta hai jo aasaani se mil jaati hain: lage trees, draw hue trees, bane models.

### Brute force

Har lage tree ke liye model load karo. Texts wahi hain, par loader har tree ke liye ek baar call hota hai, chahe wo dikhe ya nahi.

### Optimal

`Tree` apni chhoti baatein rakhta hai. Loader ko sirf `ModelStore` call karta hai, har jodi ke liye zyada se zyada ek baar. `Forest.draw` window ke trees chunta hai, har ek ke liye store se poochhta hai aur jagah aur height de deta hai. Forest kabhi nahi poochhta ki model kis tarah ka hai, isliye shadows bhi chalte hain.

```text
 Forest (many) ---------------> ModelStore ------> «interface» Loader
 plant, cut, grow,              get, made          load(species,
 draw, drawn                      |                     colour)
   | 0..* in order of planting    | one for each pair
   v                              v
 Tree                           «interface» TreeModel
 x, y, height (its own)         draw(x, y, height)
 species, colour (which model)    ^            ^
                                Full        Shadow (the program's)
```

## Code likho

Ek `Forest` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a drawing or a growth hai aur extra space O(n) small trees and O(k) models for the k pairs that were drawn hai.

Aam galti: `plant` mein hi model le lena aur tree mein rakhna. Models phir bhi share hote hain, isliye flyweight jaisa lagta hai, par pehli picture se pehle hi har look load ho jaata hai.

**Bhaari hissa share karo, aur use tabhi lao jab wo istemal ho.**
