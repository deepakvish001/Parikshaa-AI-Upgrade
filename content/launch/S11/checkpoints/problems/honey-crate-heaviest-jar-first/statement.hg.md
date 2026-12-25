Ek honey cooperative bhare hue jars ek shelf par rakhti hai. Shelf shuru me khaali hai. Phir `q` events ek-ek karke hote hain:

- `1 w`: weight `w` ka ek jar shelf par rakha jaata hai.
- `2 w`: weight `w` ka ek jar shelf se hataya jaata hai (kam se kam ek maujood hai).
- `3 c`: ek khaali crate aati hai jo total weight `c` utha sakti hai, aur packer jaanna chahti hai ki wo usme kya rakhegi.

Packer ki ek tay aadat hai. **Wo baar-baar shelf ka sabse bhaari aisa jar uthati hai jo crate me abhi bhi fit ho, aur use andar rakhti hai.** Jab shelf ka koi bacha jar fit nahi hota, wo ruk jaati hai.

Type 3 ke har event ke liye **batao ki crate me kitne jars jaate hain aur kitna weight khaali rehta hai.** Ye sirf ek sawaal hai: iske baad saare jars shelf par hi rehte hain.

Function `packCrates(events)` likho (Python aur C me: `pack_crates`) jo type 3 ke har event ka jawab usi kram me de.
