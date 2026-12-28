Patang utsav ki photo mein `n` patang ek flat picture par points hain. Uske saamne ek tani hui dor pakdi jaati hai, jise `g` fixed khambon ko chhoona hi hai. Tab har patang red side par hai ya blue side par. Yahi sawaal `d` dimensions mein poocha jaata hai, jahan dor ek flat cut hai aur patang bias wale linear classifier ke examples hain:

$$\text{red if } a \cdot x + b > 0, \quad \text{blue if } a \cdot x + b < 0, \quad a \cdot s + b = 0 \text{ for each post } s$$

Yahan $a$ koi bhi direction hai, bas saare zeros nahi, $b$ koi bhi number hai, aur koi patang cut par nahi ho sakti. Points general position mein hain: patang aur khambe milakar koi bhi `d + 1` ya kam points affinely independent hain (`d = 2` par: saare points alag hain aur koi teen ek line par nahi).

Ek **parting** har patang ke liye batati hai ki wo red hai ya blue. Dono rang aapas mein badal do to alag parting banti hai. Saari $2^n$ partings mein se kuch hi kisi cut se ban sakti hain; $2^n$ mein unka hissa **share** hai.

**`count_partings(n, d, g, q)` likho.** Teen numbers return karo: ban sakne wali partings ki ginti ka natural logarithm; share; aur patangon ki wo sabse badi ginti jiske liye, usi `d` aur `g` ke saath, share ab bhi kam se kam `q` hai. Share `q` se `0.0000001` se kam neeche ho to use pahuncha hua maano.
