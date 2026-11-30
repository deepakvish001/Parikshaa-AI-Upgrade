Hum haath se likha `next_permutation` [1 2 3] par tab tak chalate hain jab tak wo `false` na lautaye. Har frame 1 call hai: pivot i, jis j se wo swap hota hai, aur ulta kiya suffix.

3 cheezein dekho. Pivot wo aakhri jagah hai jahan value apne daayen padosi se chhoti ho. Swap ke baad suffix ab bhi gir raha hota hai, to use ulta karne se wo jitna ho sake utna chhota ban jaata hai. 3 2 1 ke baad koi pivot nahi: call sab kuch ulta karta hai, 1 2 3 wapas deta hai aur `false` lautata hai.
