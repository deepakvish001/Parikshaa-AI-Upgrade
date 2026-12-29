## Idea

Ek customer ki setting ke **teen** jawab hote hain: ye, wo, aur "sabke jaisa". Teesra koi value nahi hai. Wo value ka na hona hai, aur store me bhi aur form me bhi use na hona hi rehna chahiye. Aisi screen ki lagbhag har galti ise 0 se, "no" se, ya aaj ke sabke wale niyam se mila dene se aati hai.

## Ek-ek kadam

**1. Fark rakho, baaki nikaalo.** Jo lagta hai wo har baar padhte waqt jodkar banta hai:

```js
res.json({ ...readDefaults(), ...own, hasKey: key !== undefined });
```

Agar save karte waqt saare niyam fleet me likh dete, to page aaj waisa hi dikhta. Kal head office credit days badalta, aur school, jiska apna niyam kabhi tha hi nahi, peeche reh jaata, aur kisi ko pata nahi chalta kyon.

**2. 0 bhi ek jawab hai.** `own.creditDays || 30` taxi fleet ko mahine bhar ka udhaar de deta hai. Sawaal ye hai ki niyam hai ya nahi, ye nahi ki wo true hai ya nahi. `sms: false` ke saath bhi yahi.

**3. Khaali field aur 0** form me alag dikhte hain, to code me bhi alag hon: `Number("")` 0 hai. Pehle text dekho, number baad me banao.

**4. Select, tick box nahi.** Tick box do hi states jaanta hai, aur band ho to form kuch bhejta hi nahi. "No" aur "sabke jaisa" me fark nahi ho paata.

**5. Key ek hi taraf jaati hai.** Wo likhi jaati hai, dikhayi kabhi nahi: na `value` me, na hidden field me, na kisi doosre field ki galti ke baad. Page sirf batata hai ki key hai ya nahi. Isiliye khaali key field ka matlab "rehne do" hai.

**6. Pehle jaancho, phir ek baar save karo.** Kuch bhi likhne se pehle saare fields padhe jaate hain.

## Aam galtiyan

- `Object.assign(defaults, own)` memory me sabke niyam badal deta hai.
- `Number("1e1")` aur `Number("0x1F")` bhi numbers hain. Statement `/^\d+$/` wali baat kehta hai.
- Billing wale rules me key bhi chali gayi, "kyonki wo object me thi".

## Customer se kya kahoge

"Field khaali chhodo to fleet head office ke saath chalti hai. Number likho, 0 bhi, to wo unka apna hai, jab tak aap field khaali na karo."

## Poora solution

[[code-tabs]]
