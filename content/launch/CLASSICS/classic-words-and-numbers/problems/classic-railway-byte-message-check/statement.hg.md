Railway station ke display board ko message **bytes** ki list me milta hai (0 se 255 tak ke numbers). Ek character 1 se 4 bytes leta hai. 8 bits me likhne par uske bytes aise hone chahiye (`x` 0 ya 1 kuch bhi):

| character me bytes | pehli byte | baad ki har byte |
|---|---|---|
| 1 | `0xxxxxxx` | koi nahi |
| 2 | `110xxxxx` | `10xxxxxx` |
| 3 | `1110xxxx` | `10xxxxxx` |
| 4 | `11110xxx` | `10xxxxxx` |

Message **legal** hai agar use shuru se ant tak in shapes ke poore characters me kaata ja sake. Sirf shuru ke bits dekhe jaate hain.

**Agar poora message legal hai to characters ki ginti return karo, warna `-1`.**

Function `countCharacters(bytes)` likho (Python aur C me: `count_characters`).
