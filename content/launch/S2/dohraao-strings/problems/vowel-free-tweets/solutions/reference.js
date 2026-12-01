const tweet = require("fs").readFileSync(0, "utf8").split("\n")[0];

const VOWELS = "aeiouAEIOU";

// Keep every character that is not a vowel, in order, and count the vowels.
function removeVowels(text) {
  const kept = [];
  let removed = 0;
  for (const c of text) {
    if (VOWELS.includes(c)) removed++;
    else kept.push(c);
  }
  return [kept.join(""), removed];
}

const [shortTweet, removed] = removeVowels(tweet);
process.stdout.write(shortTweet + "\n" + removed + "\n");
