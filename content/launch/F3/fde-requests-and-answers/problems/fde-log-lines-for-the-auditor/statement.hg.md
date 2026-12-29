Request ki aisi copy banao jise log mein likhna safe ho.

Portal builder ke sales system ko bheji har request log karta hai. Auditor ko wahan buyers ke phone number aur portal ki apni key mili, par support ko lines phir bhi chahiye.

**`safe_copy(request)` likho.** `request` mein `method`, `url`, `headers` (`[name, value]` ki list) aur `body` (text ya `None`) hain. **Wahi chaar fields wala dict return karo**, safe banakar. Mask hamesha `***` text hai.

Starter mein `PRIVATE` diya hai: `name`, `phone`, `email`, `pan`, `token`, `key`. **Naam milate waqt chhote bade letters ka farak nahi, aur poora naam milna chahiye**: `project_name` private nahi hai.

- **Headers.** `authorization` ka pehla shabd rehta hai jab uske baad kuch aur ho: `Bearer ***`. Ek hi shabd wali value `***` banti hai. `cookie` aur `x-api-key` ki values bhi. Naam, kram aur baaki headers waise hi rehte hain.
- **URL.** `?` ke baad tukde hote hain, beech mein `&`. Jis `name=value` tukde ka naam `PRIVATE` mein hai uski value `***` banti hai, khaali ho tab bhi. Baaki har character waisa hi rehta hai.
- **Body.** `None` `None` hi rehta hai. Text JSON object ya list ho to khuli hui **value** return karo (text nahi), har gehrai par badal kar:
  - jis field ka naam `PRIVATE` mein hai use `***` milta hai, usmein object ya list ho tab bhi. Sirf `None` `None` rehta hai: support ko dikhna chahiye ki kuch bheja hi nahi gaya;
  - baaki har text value mein 10 ya zyada lagataar digits `***` bante hain: staff remarks mein phone number likh deta hai.
- Baaki koi bhi body, akela JSON number ya text bhi, `<N bytes>` banti hai, UTF-8 mein apne size ke saath.
