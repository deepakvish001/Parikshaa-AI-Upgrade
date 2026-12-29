## Idea

Webhook ka status sirf ek sawaal ka jawab hai: **mila ya nahi?** Wo ye nahi batata ki humein pasand aaya ya nahi. Lab ke system ke liye har `4xx` ya `5xx` ek fail hui delivery hai. Wo dobara bhejta hai, aur kaafi failure ke baad maan leta hai ki hamare address par koi nahi rehta.

Isliye jo type hum nahi sambhaalte wo error nahi hai. Humein mila, karne ko kuch nahi, aur hum `200` kehte hain. Error us body ke liye bacha kar rakho jo event hai hi nahi.

## Ek-ek kadam

**1. Bina type wale ko mana karo.** Gayab, khaali, ya number: `typeof event.type !== "string"` pehla aur aakhri dono pakad leta hai.

**2. Jo types sambhaalte ho unke naam likho.** Har type ke liye ek `case` wala `switch` poora text milaata hai. Baaki sab `default` me jaata hai.

**3. Baaki ko gino.** Chupchaap `200` ki ek keemat hai: kisi din lab kuch zaroori bheje to kisi ko dikhega hi nahi. Ginti use dikha deti hai.

```js
unhandled.set(event.type, (unhandled.get(event.type) ?? 0) + 1);
```

`Object.fromEntries` us `Map` ko wo object bana deta hai jo jawab me chahiye.

## Aam galtiyan

- `if cleared … else reject`: tab naya type `bag.recounted` achha khoon phenkwa deta hai.
- Naye type par `404` ya `400`, "taaki unhe pata chale". Unhe nahi chalega; unka system humein band kar dega.
- Bina nishaan ke chhod dena. Agli meeting me lab ki team aur apne customer ko ye list dikhao aur poochho kaun se types kaam ke hain.

## Poora solution

[[code-tabs]]
