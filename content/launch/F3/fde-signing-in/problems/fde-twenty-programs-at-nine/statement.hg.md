Nau baje Nandini ki accounting firm ke bees chhote program ledger padhna shuru karte hain, sab ek hi shared token se. Agar ledger service ne token band kar diya ho, to har ek phir se sign in karta hai. Par **naya sign in apne se pehle wale token ko khatam kar deta hai**, isliye wo ek doosre ko bahar nikaal dete hain, aur service phone karke poochti hai ki firm itni baar sign in kyun karti hai.

**`TokenDesk` class likho**, jise saare program share karte hain.

- `TokenDesk(signin, token)` ek baar banta hai, us token ke saath jo hamare paas hai.
- `await signin.new_token()` sign in karta hai aur naya token lautata hai. Isme kuch second lagte hain. Ye `SignInFailed` raise kar sakta hai.
- `async def get(self, refused=None)` token lautata hai. Program shuru mein `get()` call karta hai. Agar service `401` de, to wo mana kiye gaye token ke saath `get(refused=token)` call karta hai, aur ek baar aur try karta hai.

Niyam:

- Jab ek sign in chal raha ho, `get` call karne wale sab **usi** ka intezaar karte hain. Uske saath doosra kabhi nahi chalta.
- Wo safal ho, to intezaar karne wale sabko uska token milta hai. Wo `SignInFailed` raise kare, to intezaar karne wale sabko yahi error milta hai, aur koi khud se dobara try nahi karta. Uske baad ka agla `get` naya sign in shuru karta hai.
- Jab koi sign in nahi chal raha: agar hamare paas token hai aur wo mana kiya hua nahi hai, to use turant lautao. Shayad doosra program use renew kar chuka hai.
- Warna sign in shuru karo. Jo token mana ho chuka wo phir kabhi nahi diya jaata, chahe naya sign in fail ho jaaye.

Class ke aas paas ka program apni ghadi chalata hai aur service aur programs ban jaata hai. Ek hi pal mein pehle service token band karti hai, phir sign in khatam hote hain, phir program list ke kram mein kaam karte hain.
