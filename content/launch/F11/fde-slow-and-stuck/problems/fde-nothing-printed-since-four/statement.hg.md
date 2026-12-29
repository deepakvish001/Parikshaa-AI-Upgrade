Ek card printer ke orders printing press tak ek queue mein **records** ban kar pahunchte hain: pehle order ka design, phir uske shabd, phir uske pate. Hamara program unhe batches mein bhejta hai, kyunki press ki har call ek second leti hai, chahe usme kitne bhi records hon.

**Customer ne kya dekha.** "Chaar baje se kuch nahi chhapa. Batti `sending` dikhati hai, press theek hai, aur 900 records ruke hain." Ek parivaar ne pate ke field mein tasveer chipka di hai. Press poora batch mana kar deti hai aur ye nahi batati ki galti kis record ki hai, aur hamara program wahi batch baar baar bhejta hai.

**`empty_queue(queue, press, size)` ko** saare achhe records press tak pahunchane **chahiye**, queue ke kram mein.

- `queue` records ki list hai, har ek mein `no` aur `order` hai. `press.take(records)` ek call hai jisme 1 se `size` tak records jaate hain. Ye lautata hai
  - `"ok"`: sab chhap gaye;
  - `"bad"`: unme se kam se kam ek kabhi nahi chhap sakta, aur **koi nahi** chhapa;
  - `"busy"`: koi nahi chhapa, aur isse records ke baare mein **kuch nahi** pata chalta. Wahi call phir karo; wo lambe samay tak busy nahi rehti.
- Jo record press nahi chhaap sakti use **alag rakha** jaata hai. **Usi order** ke baad ke saare records us par tike hain, isliye wo **roke** jaate hain: unhe kabhi mat bhejo. Us order ke jo records kharaab wale se pehle hain wo hamesha ki tarah chhapte hain, aur baaki saare orders chalte rehte hain.
- `no` ki do lists wala dict return karo, kisi bhi kram mein: `aside`, wo records jo press ne mana kiye, aur `held`, wo jo unki wajah se bheje nahi gaye.
- **Limit:** `busy` calls ko chhod kar zyada se zyada `n / size` calls karo, upar ki taraf round karke, jahan queue mein `n` records hain, aur alag rakhe har record ke liye `2 * log2(size)` aur. `size` do ki power hai: 64 ho to ek kharaab record ke liye 12 calls aur, 64 nahi.

Program chalta hai, par atak jaata hai. **`empty_queue` ko theek karo.** Uske aas paas ka program press banta hai. Koi niyam ya limit toote to wo `stopped` aur wajah print karta hai.
