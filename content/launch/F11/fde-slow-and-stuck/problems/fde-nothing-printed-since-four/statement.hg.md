`empty_queue` ko theek karo: wo card printer ki queue ke records batches mein press ko bhejta hai, par ek kharaab record se baaki nahi rukne chahiye.

**Customer ne kya dekha.** "Chaar baje se kuch nahi chhapa. Batti `sending` dikhati hai, press theek hai, aur 900 records ruke hain." Ek parivaar ne pate ke field mein tasveer chipka di. Press poora batch mana karti hai par record nahi batati, aur hamara program wahi batch baar baar bhejta hai.

**`empty_queue(queue, press, size)` ko** saare achhe records press tak pahunchane **chahiye**, queue ke kram mein.

- `queue` records ki list hai, har ek mein `no` aur `order` hai.
- `press.take(records)` ek call hai jisme 1 se `size` tak records jaate hain. Ye lautata hai
  - `"ok"`: sab chhap gaye;
  - `"bad"`: kam se kam ek kabhi nahi chhap sakta, aur **koi nahi** chhapa;
  - `"busy"`: koi nahi chhapa, aur isse records ke baare mein **kuch nahi** pata chalta. Wahi call phir karo; wo lambe samay tak busy nahi rehti.
- Jo record press nahi chhaap sakti use **alag rakha** jaata hai. **Usi order** ke baad ke saare records **roke** jaate hain: unhe kabhi mat bhejo. Usse pehle wale hamesha ki tarah chhapte hain, aur baaki saare orders chalte rehte hain.
- **Limit:** `busy` calls ko chhod kar, queue ke `n` records ke liye zyada se zyada `n / size` calls karo, upar ki taraf round karke, aur alag rakhe har record ke liye `2 * log2(size)` aur. `size` do ki power hai: 64 ho to ek kharaab record ke liye 12 calls aur, 64 nahi.

`no` ki do lists wala **dict return karo**, kisi bhi kram mein: `aside`, mana kiye gaye records, aur `held`, jo unki wajah se bheje nahi gaye.

Aas paas ka program press banta hai. Koi niyam ya limit toote to wo `stopped` aur wajah print karta hai.
