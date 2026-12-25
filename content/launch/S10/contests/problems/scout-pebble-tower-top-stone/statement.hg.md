Camp me scouts ne `n` pebbles ek line me rakhe. Har pebble white (`0`) ya black (`1`) hai.

Game me line ke ek hisse par tower banta hai. Pebbles `l..r` ko neeche ki manzil maano. Upar wali manzil me ek pebble kam hota hai: uska har pebble do padosi pebbles par baithta hai, aur wo black **theek tab hota hai jab un dono ke rang alag hon**. Aise manzil par manzil banao, jab tak ek manzil me sirf ek pebble na bache. Wahi top pebble hai. Agar `l = r` hai, to top pebble khud pebble `l` hai.

Scout master line ke `q` hisse batata hai. Line kabhi nahi badalti: har tower ke baad pebbles wapas rakh diye jaate hain.

**Har hisse ke liye top pebble ka rang batao.**

Function `topStones(n, row, parts)` likho (Python aur C me: `top_stones`) jo rang usi order me `0` aur `1` ki ek string me lautaye.
