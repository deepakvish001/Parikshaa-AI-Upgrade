Bhusawal yard me `n` coaches ka ek rake apne engine ke peeche khada hai. Shuru me coaches engine ki taraf se `1, 2, …, n` numbered hain: coach `1` engine se juda hai aur coach `n` aakhri hai.

Rake ke jaane se pehle carriage staff kuch coaches ko **pit line** me check karta hai. Pit line ek chhota **dead-end** track hai: ek coach andar jaata hai, aur bahar sirf wahi coach aa sakta hai jo **sabse baad me** andar gaya aur abhi bhi wahan hai.

Tumhe `q` commands milte hain, har line par ek:

- `D x`: coach `x` rake se alag karke pit line me bheja jaata hai. Uske aage aur peeche ke coaches aapas me jod diye jaate hain, to rake band ho jaata hai. Coach `x` abhi rake me hai.
- `R`: pit line ke khule sire wale coach ka check ho gaya, aur wo **apni purani jagah** wapas aata hai: us coach ke theek peeche jo jaate waqt uske aage tha, aur us coach ke theek aage jo uske peeche tha. (Us pal wo do coaches phir se ek doosre ke bagal me hain.) Agar pit line khaali hai, to kuch nahi hota.
- `Q x`: guard coach `x` ke baare me poochta hai, jo abhi rake me hai. **Uske theek aage wale coach ka number aur theek peeche wale coach ka number print karo**, "koi nahi" ke liye `0` (aage engine hai, ya `x` aakhri coach hai).

Example ke liye, `n = 5` ke saath: `D 2` aur `D 4` ke baad rake `1 3 5` hai, to `Q 3` `1 5` print karta hai. Phir `R` coach 4 ko, jo aakhri bheja gaya tha, 3 aur 5 ke beech wapas laata hai: rake `1 3 4 5` hai, aur `Q 5` `4 0` print karta hai.

Teen functions likho: `detachCoach(x)`, `putBack()` aur `neighbours(x)` (Python aur C me: `detach_coach`, `put_back`, `neighbours`). Rake me 200000 coaches ho sakte hain aur 60000 commands, isliye ek saada array jise har command par dhoondha aur khiskaaya jaaye bahut dheema hai: har function ko `O(1)` banao.
