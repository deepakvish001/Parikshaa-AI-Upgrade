Merge tree se cluster labels nikaalo, use height se aur groups ki ginti se kaatkar.

Calls `0` se `n - 1` shuru mein apne-apne group mein hain. Phir $n - 1$ jod hote hain. Jod $i$ (0 se) ids `left[i]` aur `right[i]` wale groups jodta hai, jo `height[i]` door the, aur group `n + i` banata hai. Heights kabhi nahi girti: `height[i] ≤ height[i + 1]`.

Do tareekon se pehle ruko:

- **height se**: har wo jod rakho jiski height **zyada se zyada** `line` ho;
- **count se**: pehle utne jod rakho ki theek `k` groups bachein.

Har tareeke mein groups ko **pehli baar dikhne** ke kram mein number do: call 0 group 0 mein, aur calls par chalte hue har naya group agla khaali number leta hai.

**`cut_tree(n, left, right, height, line, k)` likho.** Teeno lists `n - 1` lambai ke arrays hain (`n` 1 ho to khaali). `n` lambai ke **do arrays return karo**: height se group numbers, phir count se. Inputs mat badalna.
