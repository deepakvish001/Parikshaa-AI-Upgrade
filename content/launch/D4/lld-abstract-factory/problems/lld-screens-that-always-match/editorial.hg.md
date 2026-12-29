## Samasya

**Ek hi object se screen ke saare widgets banwao, taaki wo hamesha match karein.**

```text
Input         Output
8             yes
open light    yes
button save   [save] [cut|copy]
menu          yes
item cut      [save*] [cut|copy]
item copy
show
press save
show
```

Light theme dono widgets banata hai, isliye dono mein square brackets hain. Press usi button tak pahunchta hai jise screen phir draw karegi.

## Samasya samjho

- `Theme` ek poori family banane ka vaada hai: ek button aur ek menu jo saath ke hain.
- `Screen` kisi asli class ka naam nahi leti. Wo `Theme`, `Button` aur `Menu` jaanti hai.
- Widget ki apni state hoti hai, isliye wo ek baar banta hai aur phir rakha jaata hai.

> **Note:** Isi ko abstract factory kehte hain: ek interface jisme family ke har member ke liye banane wala ek method hai.

## Hal tak pahuncho

### Example 1: do forms saath saath khule hue

Form 1 light hai aur uspar `pay` button hai. Form 2 dark hai aur uspar bhi `pay` hai. Form 2 par dabane se `##pay##` milta hai, aur form 1 ab bhi `[pay]` dikhata hai.

**Kyun ye example?** Do families ek hi waqt par zinda hain, aur har form apni family ke saath rehta hai.

### Brute force

Screen mein light ya dark shabd rakho aur jahan bhi kuch banta hai wahan ek `if` likho. 2 kism ke widgets aur 2 themes tak ye chhota lagta hai. Har naya theme un sab jagahon ko chhoota hai, ek jagah bhool gaye to screen mix ho jaati hai, aur `PaperTheme` ke liye koi branch hai hi nahi.

### Optimal

Har theme ke liye ek button class aur ek menu class likho, aur theme class sirf unhe banaye. Chunaav ek baar hota hai, jab theme `Screen` ko diya jaata hai. Uske baad mix screen ho hi nahi sakti, kyunki widgets ka source ek hi hai. Naya theme matlab kuch nayi classes, aur `Screen` band rehti hai.

```text
   Screen ------------> «interface» Theme
   addButton, addMenu    makeButton, makeMenu
   addItem, press, show    ^        ^       ^
      |                    |        |       |
      | 0..*          LightTheme DarkTheme PaperTheme (the program's)
      v                    | makes  | makes
  «interface» Button  LightButton DarkButton
  «interface» Menu    LightMenu   DarkMenu
```

## Code likho

Ek `Screen` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a show, O(1) for the rest hai aur extra space O(w) hai.

Aam galti: Theme mein ek menu banakar wahi baar baar dena. Factory kai screens share karti hain, uske products nahi: har call ko naya object dena hai.

**Family ek baar chuno, aur uske saare members ek hi object se banwao.**
