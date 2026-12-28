Ek loan desk apni purani files se sawaalon ki ek tree banata hai. Editor wala program bina error ke chalta hai, par kuch galat hai. Baar baar ek sawaal bade dher se **ek ya do loan** kaat kar alag kar deta hai aur baaki dher waisa hi mila-jula rehta hai. Tree apni depth kharch kar deti hai, aur naye loans ko kharab jawab milte hain. **Galti dhoondho aur program theek karo.** Galti ek hi hai; padhna, print karna aur nodes ka kram sahi hai.

`build_tree(X, y, max_depth)` ko ye karna chahiye. `X` ka shape `(n, p)` hai, poore numbers; `y` mein 0 aur 1 hain (1 = wapas nahi chukaya). Jis dher mein $q$ hissa ones hain, uski impurity $2q(1-q)$ hai.

- Root mein saare loans hain aur uski depth 0 hai. Node **leaf** hai jab uske saare loans ka `y` ek hi ho, jab uski depth `max_depth` ho, ya jab usme kisi feature ki do alag values na hon.
- Baaki har node ek sawaal poochta hai `x[feature] <= threshold`: haan to left, nahi to right. Threshold us node mein us feature ki do padosi alag values ka beech hai. Values poore numbers hain, isliye wo `.0` ya `.5` par khatam hota hai aur ek decimal use poora dikhata hai.
- Sabse achha sawaal ye hai: node ka ek loan random uthao, har ek ka chance barabar, aur dekho wo jis child mein jaata hai uski impurity kya hai. Is number ki **expected value** jitni ho sake chhoti honi chahiye.
- Sabse chhoti se `1e-9` ke andar wali expected values barabar hain: tab sabse chhota feature jeetta hai, phir sabse chhota threshold.

Har node ke liye ek tuple `(feature, threshold, loans, ones)` ki list return karo: pehle node, phir uske left child ke neeche sab kuch, phir right child ke neeche sab kuch. Leaf ka feature `-1` aur threshold `0` hai.
