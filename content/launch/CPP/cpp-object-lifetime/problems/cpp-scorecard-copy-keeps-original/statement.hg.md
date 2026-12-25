Scorer har scorecard ko ek object rakhta hai jiske paas runs ka apna array hai, har over ke liye ek entry. Class `ScoreCard` di hui hai, par do hisse gayab hain. Card ki copy **alag** honi chahiye: copy badalne se original kabhi nahi badalta.

**`ScoreCard` ka copy constructor aur destructor likho.** Static member `ScoreCard::sheets` hamesha abhi rakhe gaye run arrays ki ginti ho: diya hua constructor apne array ke liye `1` jodta hai, tumhara copy constructor apne array ke liye `1` jode, aur tumhara destructor array free karke `1` ghataaye.

Program `1` se numbered cards par ye commands chalata hai:

- `try i p x`: card `i` ko **value se** do, copy ke over `p` mein `x` jodo. Copy ka total, card `i` ka total aur function ke andar `sheets` print karo.
- `dup i`: card `i` ki copy naye card ke roop mein rakho. Uska number aur `sheets` print karo.
- `edit i p x`: card `i` ke over `p` mein `x` jodo aur total print karo.
- `bin i`: card `i` destroy karo aur `sheets` print karo.

Binned card par command `no` print karti hai.
