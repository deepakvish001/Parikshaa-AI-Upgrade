## Idea

Events hum tak kis kram me pahunchte hain, ye network ka ittefaq hai. Maayne lab ka kram rakhta hai, aur lab use `seq` me likhta hai. Lalchane wali marammat hai "jo event pichle se purana ho use chhod do". Isse `status` theek ho jaata hai par blood group kho jaata hai, kyunki yahan event poora bag nahi hai, sirf **jo badla** wo hai. Der se aaye event 1 me aisa field ho sakta hai jo uske baad kisi ne nahi bataya.

Isliye events ko hi rakho, aur bag ko unse lab ke kram me nikaalo.

## Ek-ek kadam

**1. `seq` se rakho.** Har bag ke liye `seq` se `changes` ka ek `Map` hai. Dohraaye event ko apna number bhara milta hai aur kuch nahi badalta.

**2. Kram se ek ke upar ek rakho.**

```js
const seqs = [...events.keys()].sort((a, b) => a - b);
const fields = Object.assign({}, ...seqs.map((seq) => events.get(seq)));
```

Baad wala object apne fields ko upar likh deta hai aur baaki ko nahi chhoota. Statement ka niyam yahi hai, aur `null` bhi upar likha jaata hai.

**3. Khaali jagah dhoondho.** 1 se sabse bade number tak jao aur jo nahi hai use likh lo. Khaali `missing` ka matlab hai ki tasveer poori hai; warna support ko pata hai ki kya maangna hai.

Doosra achha tareeka: har field ke saath uski value aur use set karne wala `seq` rakho, aur tabhi likho jab naya `seq` bada ho.

## Aam galtiyan

- Bina function ka `sort()` numbers ko text ki tarah milaata hai: 10, 9 se pehle aa jaata hai.
- `value ?? old` ya `if (value)`: fridge se nikaala gaya bag screen par fridge me hi rehta hai.
- Pahunchne ke time se, ya do machines ki ghadiyon se kram banana.
- Bhejne wala koi number na de to andaaza mat lagao. Event ko ishaara maano ki kuch badla hai, aur unki API se bag ki abhi ki haalat poochho.

## Poora solution

[[code-tabs]]
