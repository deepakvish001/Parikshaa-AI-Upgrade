## Samasya

**Trips mein woh bus codes dhoondho jo list ki kisi bus ke nahi hain. Aisi rows ko orphans kehte hain: bina parent ke bachche.**

## Samasya samjho

Depot ke check ka khayal galat nahi hai. Woh doosri table ki 1 row ki wajah se fail hota hai: jo bus apne number ka intezaar kar rahi hai uska `FLT_NO` NULL hai.

`buscd NOT IN ('B-12', 'B-15', NULL)` AND se jude 3 sawaal poochta hai. Aakhri wala, `buscd <> NULL`, kabhi true nahi hota. Isliye poora test kisi bhi trip ke liye kabhi true nahi hota.

> **Note:** Jo check koi row nahi deta uske 2 matlab hain: "sab theek hai" ya "main toota hua hoon". Bharosa karne se pehle use ek jaani hui galti dikhao, yahan `B-77`.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein bina number ki ek bus hai, aur orphan `B-77` bhi, jo foreman ko yaad hai. Purani query us par chup rehti hai.

`NOT EXISTS` zyada surakshit sawaal poochta hai: kya is number ki koi bus hai? NULL number kisi se match nahi karta, isliye kuch nahi bigaadta. 2 buses par ek hi number bhi dikkat nahi, kyunki hum sirf poochte hain ki koi hai ya nahi.

Phir doosri taraf dekho. NULL `buscd` wali trip ko bhi koi bus nahi milti, par woh galat code nahi, missing code hai. Use hum saaf likh kar bahar rakhte hain.

> **Note:** Is check mein bade-chhote akshar theek mat karo. `b-12` stored hai to baad ka join uski trips kho dega, aur customer ko ye pata hona chahiye.

## Code likho

Pehla tab `NOT EXISTS` leta hai, doosra `LEFT JOIN`, aur teesra wahi purani query hai jisme se NULL hata diye gaye.

[[code-tabs]]

## Jaancho aur seekho

Buses ki khaali list, chhote akshar wala code, aur sabse aakhir mein type hui purani trip try karo.

**Time complexity:** `T` trips aur `B` buses ho to `FLT_NO` par index hone par `O(T log B)`, upar se grouping. Index na ho to `O(T · B)` tak.

**Jin tables ko join karna hai, un sab par join se pehle ye check chalao.**
