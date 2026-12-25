const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// primes holds k primes. Return the n-th lucky number.
function nthJersey(n, k, primes) {
  const lucky = new Array(n);
  lucky[0] = 1;
  const at = new Int32Array(k);
  const product = Float64Array.from(primes);
  for (let size = 1; size < n; size++) {
    let best = product[0];
    for (let j = 1; j < k; j++) if (product[j] < best) best = product[j];
    lucky[size] = best;
    for (let j = 0; j < k; j++) {
      if (product[j] === best) product[j] = primes[j] * lucky[++at[j]];
    }
  }
  return lucky[n - 1];
}

const [n, k] = data;
console.log(String(nthJersey(n, k, data.slice(2, 2 + k))));
