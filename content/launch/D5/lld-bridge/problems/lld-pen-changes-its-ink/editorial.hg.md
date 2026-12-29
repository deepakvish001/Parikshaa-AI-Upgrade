## Samasya

**Pen ko kabhi bhi ink badalne do, aur jo likha hai wo sab rakho.**

```text
Input                Output
10                   5
bottle well blue 8   3
gel tube red 4       blue:mango blue:app
pen mine well        8
write mine mango     well
write mine apple     3
page mine            0
used mine
change mine tube
write mine tea
write mine sun
```

Bottle mango aur app likhkar khaali ho jaati hai. Gel tea likhta hai, aur uski aakhri ek letter ki ink sun ke liye kam hai.

## Samasya samjho

- Kitna bacha hai, ye ink ki baat hai, isliye ek ink wale do pens ek doosre ko mehsoos karte hain.
- Kya likha hai, ye pen ki baat hai, isliye ink jaane par bhi rehta hai.
- `change` purana object khud lautata hai, kyunki wo phir kaam aa sakta hai.

> **Note:** Ye aisa bridge hai jiska ek hissa program chalte waqt badla jaata hai. Inheritance se ye mumkin nahi: object apni class nahi badal sakta.

## Hal tak pahuncho

### Example 1: dukaan ki bill book aur do pens

Ek bottle mein 4 letters ki red ink hai. Pehla pen `rice` likhta hai aur 4 milte hain. Phir wo 5 wala blue gel leta hai aur `dal` likhta hai. Uska page `red:rice blue:dal` hai, 7 letters kharch hue, aur gel mein kisi bhi pen ke liye 2 bache hain.

**Kyun ye example?** Do rangon wala ek page dikhata hai ki rang word likhte waqt hi tay ho jaata hai.

### Brute force

`BottlePen` aur `GelPen` likho. Doosri ink ke liye doosra pen banana padega aur page aur ginti haath se le jaani padegi, aur har nayi ink ek aur pen hai.

### Optimal

`Pen` mein ink ka ek field hai. `write` usse ink maangta hai, phir rang, aur taiyaar tukda rakh leta hai. `change` field badalta hai aur kuch aur nahi chhoota. `page` copy deta hai.

```text
                     has one, can be changed      «interface»
      Pen          ------------------------->        Ink
  page, used                                  flow(wanted), colour()
  write(word)                                    ^     ^     ^
  change(ink)                                    |     |     |
                                        BottleInk  GelInk  MagicInk
                                                         (program's)
```

## Code likho

Ek `Pen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length) for a word, O(p) for a page hai aur extra space O(p) hai.

Aam galti: Page padhte waqt rang poochna. Jab tak koi ink nahi badalta, sab sahi dikhta hai.

**Har baat us object mein rakho jiske paas wo badlaav ke baad bhi honi chahiye.**
