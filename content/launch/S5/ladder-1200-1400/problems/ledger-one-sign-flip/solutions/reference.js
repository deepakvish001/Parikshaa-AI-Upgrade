// One pass with a stack of open brackets. For every term (a number or a bracket) we know its value
// v and its sign eff in the whole line (the product of the operators in front of it and of all the
// brackets around it). Changing the operator in front of that term changes the total by -2 * eff * v.
// Every value stays within 2 * 10^14, far below 2^53, so plain numbers are exact.
function bestAfterOneFlip(s) {
    const n = s.length;
    const value = new Float64Array(n + 1);
    const eff = new Int8Array(n + 1), gop = new Int8Array(n + 1), had = new Uint8Array(n + 1);
    let top = 0, op = 1, hasOp = false, best = 0, i = 0;
    eff[0] = 1;
    while (i < n) {
        const c = s.charCodeAt(i);
        if (c >= 48 && c <= 57) {
            let v = 0;
            while (i < n && s.charCodeAt(i) >= 48 && s.charCodeAt(i) <= 57) v = v * 10 + (s.charCodeAt(i++) - 48);
            const e = eff[top] * op;
            value[top] += op * v;
            if (hasOp) best = Math.max(best, -2 * e * v);
            hasOp = false;
            continue;
        }
        if (c === 43 || c === 45) {
            op = c === 43 ? 1 : -1;
            hasOp = true;
        } else if (c === 40) {
            top++;
            value[top] = 0;
            eff[top] = eff[top - 1] * op;
            gop[top] = op;
            had[top] = hasOp ? 1 : 0;
            op = 1;
            hasOp = false;
        } else {
            const v = value[top], e = eff[top], o = gop[top], h = had[top];
            top--;
            value[top] += o * v;
            if (h) best = Math.max(best, -2 * e * v);
        }
        i++;
    }
    return value[0] + best;
}

const s = require("fs").readFileSync(0, "utf8").trim();
console.log(String(bestAfterOneFlip(s)));
