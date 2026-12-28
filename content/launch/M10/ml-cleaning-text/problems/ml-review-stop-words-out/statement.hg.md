Kapde ki ek dukaan apne reviews computer se padhti hai. `hai`, `ka` aur `aur` jaise words har review mein hote hain aur kapde ke baare mein kuch nahi batate. Aise words ko **stop words** kehte hain, aur unhe nikaal diya jaata hai.

Par bani banayi list mein `nahi` bhi hai. Uske bina `accha nahi hai` sirf `accha` reh jaata hai, yaani ulta matlab! Isliye dukaan ek doosri list rakhti hai: wo words jo kabhi nahi nikalne chahiye.

**`drop_stop_words(words, stop, keep)` likho.** Teeno strings ki lists hain. Review ka word tab nikalta hai jab wo `stop` mein ho **aur** `keep` mein **na** ho. Milaate samay capital aur small letters ek hi maane jaate hain, par jo word bachta hai wo waisa hi return hota hai jaisa likha tha.

Do cheezein return karo: bache hue words ki list, purane kram mein, aur bacha hua **share**:

$$\text{share} = \frac{\text{words that stay}}{\text{words in the review}}$$

Jo word do baar aaye wo do baar gina jaata hai. Jis review mein koi word nahi, uska share `0.0` hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
