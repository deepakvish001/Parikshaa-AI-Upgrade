Indore ke ek gully cricket tournament ka scorer innings ki har ball ek hi line par likhta hai, chhote **tokens** ki tarah, single spaces se alag:

- `0`, `1`, `2`, `3`, `4`, `5` ya `6`: ek **legal ball** aur us par bane runs;
- `W`: ek **wicket**. Ye legal ball hai aur isme koi run nahi;
- `wd`: ek **wide**. Ye 1 run deti hai aur legal ball **nahi** hai (ye dobara daali jaati hai);
- `nb`: ek **no-ball**. Ye 1 run deti hai aur legal ball **nahi** hai;
- `nb` ke baad 1 se 6 tak ek digit, jaise `nb4`: aisi no-ball jis par batter ne utne runs maare. Ye **1 + utne** runs deti hai (to `nb4` 5 deti hai) aur legal ball nahi hai.

Ek **over** 6 legal balls ka hota hai. Overs `O.B` ki tarah likhe jaate hain: `O` poore overs aur `B` chal rahe over ki legal balls, to 23 legal balls `3.5` hain aur 24 legal balls `4.0`.

Jab **10th wicket** girta hai, team **all out** ho jaati hai: innings turant khatam, aur us wicket ke baad ka har token chhod diya jaata hai. 10th wicket khud ek legal ball ginta hai.

**Score `runs/wickets` ki tarah print karo, phir ek space, phir overs `O.B` ki tarah.**

Input ek poori line hai. Ye space se shuru ya khatam nahi hoti.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
