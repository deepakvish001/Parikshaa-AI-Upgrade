## Idea

Do cheezein mil gayi thi: **file**, jo badi hai aur jaa sakti hai, aur order ka **record**, jo chhota sa hai aur rehta hai. Jab tak record hai hum der se aaye parivaar ko sach bata sakte hain: `410 Gone`, "yahan tha, is din tak". `404` ka matlab hai "maine iska naam hi nahi suna", aur usse log ghabrate hain.

## Ek-ek kadam

**1. Sahi pal se gino.** Record me `orderedAt` aur `finishedAt` dono hain. Jo scan paanch din line me ruka, order se ginne par wo apne saat me se paanch din kho deta.

**2. State nikaalo, likhkar mat rakho.**

```js
return now() < scan.finishedAt + KEEP ? "done" : "expired";
```

Agar `expired` raat ki safaai ko likhna padta, to scan safaai aane tak khula rehta, aur jis raat safaai fail ho us raat ke baad hamesha. Faisla ghadi karti hai; safaai sirf jagah banati hai.

**3. Safaai files hataati hai, aur kuch nahi.** Wo usi function se poochhti hai, isliye dono hamesha ek baat kehte hain. Jo file pehle hi jaa chuki use wo chhod deti hai: tab usi raat doosri baar chalna nuksaan nahi karta aur jawab khaali list hota hai.

**4. Tareekh pehle se batao.** `keepUntil` pehle din se jawab me hai, aur parivaar ke message me bhi jaa sakta hai.

## Aam galtiyan

- File ke saath order bhi mita dena. Agli baar phir `404`.
- Server me saat din ka `setTimeout`: pehla restart use bhool jaata hai.

## Customer se kya kahein

"Parivaaron ko dikhta hai ki tasveerein kab tak yahan hain, aur uske baad darr ki jagah ek saaf vaakya. Negatives aapke paas hi hain, isliye naya scan hamesha ho sakta hai. Kitne din rakhna hai, ye settings me ek number hai."

## Poora solution

[[code-tabs]]
