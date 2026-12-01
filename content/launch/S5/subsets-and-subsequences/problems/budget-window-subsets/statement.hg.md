Har Diwali par Chandni Chowk ki Kapoor Sweets badi companies ke liye gift orders pack karti hai. Har order ke liye dukaan ke paas `n` gift lots hain, number `0` se `n − 1` tak, aur lot `i` ka ek daam hai. Company ka budget ek **khidki** hai: kul daam kam se kam `L` rupaye aur zyada se zyada `R` rupaye hona chahiye.

Ek **pick** lots ka koi bhi set hai: har lot usme hai ya nahi. Order me **kam se kam ek lot** hona chahiye, to bina lot wala pick nahi gina jaata, tab bhi jab `L = 0` ho. Same daam wale do lots phir bhi do alag lots hain.

Tumhe `t` orders milte hain. **Har order ke liye print karo ki kitne non-empty picks ka kul daam `s` aisa hai ki `L ≤ s ≤ R`.** Khidki ke dono sire gine jaate hain. Agar koi pick fit nahi hota, to `0` print karo.

Ise ek recursive function `countWindow(prices, i, total, low, high)` se likho (Python aur C me: `count_window`). Lots `0` se `i − 1` tak ka faisla ho chuka hai aur `total` li gayi lots ka daam hai. Function lautata hai ki lots `i` se `n − 1` tak ka faisla kitne tareekon se aisa total deta hai jo khidki ke andar ho. Har lot ke liye uske paas do choices hain, skip ya take, to wo khud ko do baar call karta hai. Is ginti me wo pick bhi hai jo kuch nahi leta; socho us pick ka total kya hai.

Daam `10^9` tak jaate hain, to ek total `2^31` paar kar sakta hai. Total ke liye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
