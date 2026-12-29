Ludhiana ki ek dukaan 12,000 tractor parts bechti hai. Counter par Harpreet ek hi search box mein likhti hai aur kisaan khada rehta hai: `oil fil fits:575 max:500 -used`. Purani search ye poora text dhoondti thi aur use kuch nahi milta tha. Harpreet ne tumhe bataya hai ki aisi line se uska kya matlab hai.

**`search(parts, query, limit)` likho.** Har part ek dict hai: `code`, `name`, `note`, `fits` (tractor models ki list) aur `price` **paisa** mein.

*Word* letters aur digits ki lagataar line hai; baaki sab kuch words ko alag karta hai. Chhote aur bade letters har jagah barabar hain. Query spaces par tukdon mein bant-ti hai, aur har tukda inme se ek hai:

- `fits:575`: part is model mein lagna chahiye. Model `fits` ke kisi ek model ke barabar hona chahiye, poora.
- `max:500`: price **zyada se zyada** itne **rupaye** ho.
- `-used`: jis part ke name ya note mein is tukde ka **koi bhi** word ho, wo bahar. Word barabar hona chahiye, poora.
- Baaki kuch bhi: tukde ke saare words search words hain, isliye `oil-fil` se do bante hain.

Kai filters hon to sab lagne chahiye. **Har search word milna chahiye**: name ya note ka koi word usse *shuru* hona chahiye, kyunki Harpreet poora type nahi karti. Har search word ke liye part ko sabse achhe match ke points milte hain:

- **3** points: name ka koi word barabar hai;
- **2** points: name ka koi word usse shuru hota hai;
- **1** point: sirf note ka koi word usse shuru hota hai ya barabar hai.

Points se sort karo, zyada wale pehle; phir sasta part; phir `code` alphabetical order mein. Ek dict return karo jisme `found` hai, yaani kitne parts mile, aur `codes`, yaani unme se pehle `limit` ke codes ki list.
