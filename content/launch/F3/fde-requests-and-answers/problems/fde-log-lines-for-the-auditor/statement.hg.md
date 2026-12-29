Portal builder ke sales system ko bheji har request log mein likhta hai, taaki support dekh sake kya gaya. Builder ke auditor ne log khola to buyers ke phone number aur portal ki apni key mili. Support kehta hai: "Lines to hume chahiye. Unke bina hum andhe hain."

**`safe_copy(request)` likho.** `request` mein `method`, `url`, `headers` (`[name, value]` ki list) aur `body` (text ya `None`) hain. Wahi chaar fields wala dict return karo, surakshit banakar. Mask hamesha `***` text hai.

Starter mein `PRIVATE` diya hai: `name`, `phone`, `email`, `pan`, `token`, `key`. **Naam milate waqt chhote bade letters ka farak nahi hota, aur poora naam milna chahiye**: `project_name` private nahi hai.

- **Headers.** `authorization` ki value ka pehla shabd rehta hai jab uske baad kuch aur bhi ho: `Bearer ***`. Ek hi shabd wali value `***` ban jaati hai. `cookie` aur `x-api-key` ki values `***` ban jaati hain. Naam, kram aur baaki saare headers waise hi rehte hain.
- **URL.** `?` ke baad tukde hote hain, beech mein `&`. Jis `name=value` tukde ka naam `PRIVATE` mein hai uski value `***` ban jaati hai, khaali ho tab bhi. URL ka baaki har character waisa hi rehta hai.
- **Body.** `None` `None` hi rehta hai. Text JSON object ya list ho to khuli hui **value** return karo (text nahi), har gehrai par aise badal kar:
  - jis field ka naam `PRIVATE` mein hai use `***` milta hai, usmein kuch bhi ho, object ya list bhi. Sirf `None` `None` rehta hai, kyunki support ko dikhna chahiye ki kuch bheja hi nahi gaya;
  - baaki har text value mein 10 ya zyada lagataar digits `***` ban jaate hain: staff remarks mein phone number likh deta hai.
- Baaki koi bhi body, akela JSON number ya text bhi, `<N bytes>` ban jaati hai, UTF-8 mein apne size ke saath.
