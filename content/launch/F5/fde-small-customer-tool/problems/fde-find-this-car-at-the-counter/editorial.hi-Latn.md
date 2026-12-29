## Idea

Records theek hain; sawaal ek jaldi me baitha insaan likhta hai, doosre insaan ki boli hui baat sunkar. Front office ki search compare karne se pehle **dono taraf ko ek hi roop me** laati hai, aur kabhi khaali page se jawab nahi deti: wo kehti hai kya hua aur uska matlab kya hai.

## Ek-ek kadam

**1. Numbers ka ek roop.** Small letters, space nahi, `-` nahi, card par bhi aur sawaal me bhi:

```js
const squeeze = (text) => text.toLowerCase().replace(/[\s-]/g, "");
```

Card khud nahi badalta. Leena customer ko wahi padhkar sunati hai jo workshop ne likha hai.

**2. Naam alag tarah ka text hai.** `Anne-Marie` me `-` naam ka hissa hai, isliye naam likhe hue se compare hote hain, sirf small letters me.

**3. Khaali sawaal.** `"".includes` chupchaap wala jaal hai: har text me khaali text hota hai. Akela `-` `squeeze` ke baad khaali ho jaata hai, aur poori customer list screen par aa jaati, ek anjaan ke saamne. Isliye jaanch squeeze ke baad aati hai.

**4. Gino, sort karo, phir kaato.** Pehle sab jo mele, phir naye pehle, phir bees. Pehle kaat doge to page `Found: 20.` kahega aur pichle hafte ki visit chhoot jaayegi.

**5. "Nahi mila" ka matlab "kabhi nahi aaya" nahi hai.** Gaadi aaj subah aayi ho sakti hai, sync ke baad. Pichle sync ka time hi Leena se doosri file kholne se pehle ek sawaal aur puchhwata hai.

**6. Likha hua page me do baar wapas jaata hai**, field me aur sentence me. Dono `esc` se hokar jaate hain, aur workshops ke naam bhi: kisi ne vaada nahi kiya ki unme `<` nahi hoga.

## Aam galtiyan

- Sirf sawaal squeeze hota hai, aur `mh-15-cd-1203` chhupa rehta hai.
- Compare wala text dikha diya, to customer `mh15ab1203` sunta hai.
- Bina upar ki limit wali search: 40 cards par theek, 40,000 par slow.

## Customer se kya kahoge

"Workshop ne number kaise bhi likha ho, gaadi mil jaati hai, aur page batata hai ki list kitni taazi hai."

## Poora solution

[[code-tabs]]
